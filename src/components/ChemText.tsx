import React from 'react';
import ReactMarkdown from 'react-markdown';

/**
 * Unwraps LaTeX text macros like \text{...}, \mathrm{...}, \textbf{...}, \mathbf{...}
 */
function unwrapLatexMacros(input: string): string {
  let result = input;
  const macroPattern = /\\(?:text|mathrm|mathbf|mathit|mathsf|textbf|textit|textrm|operatorname)\s*\{([^{}]*)\}/g;
  let safety = 0;
  while (macroPattern.test(result) && safety < 10) {
    result = result.replace(macroPattern, '$1');
    safety++;
  }
  return result;
}

/**
 * Converts LaTeX \frac{a}{b}, \dfrac{a}{b}, \tfrac{a}{b} into readable inline division
 */
function convertLatexFractions(input: string): string {
  let result = input;
  const fracPattern = /\\(?:d|t)?frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g;
  let safety = 0;
  while (fracPattern.test(result) && safety < 10) {
    result = result.replace(fracPattern, (_match, num: string, den: string) => {
      const cleanNum = num.trim();
      const cleanDen = den.trim();
      const wrapNum = /[+\-]/.test(cleanNum) ? `(${cleanNum})` : cleanNum;
      const wrapDen = /[+\-*/\s]/.test(cleanDen) ? `(${cleanDen})` : cleanDen;
      return `${wrapNum} / ${wrapDen}`;
    });
    safety++;
  }
  return result;
}

/**
 * Cleans raw LaTeX & shorthand chemistry notation into structured marker text
 * so ChemText / ChemMarkdown can render textbook-grade subscripts, superscripts,
 * ion charges, thermodynamic terms (ΔᵣH°₂₉₈, E°ₚᵢₙ), and stacked reaction arrows.
 */
export function sanitizeLatexToMarkerText(raw: string): string {
  if (!raw) return '';

  let text = raw;

  // 1. Replace display math $$...$$ and \[...\] and inline math $...$ and \(...\)
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  text = text.replace(/\$([^$\n]+?)\$/g, '$1');

  // 2. Replace LaTeX arrows with conditions into structured markers
  text = text
    .replace(/\^\\circ|\^\{\\circ\}|\\circ/g, '°')
    .replace(/\\xrightarrow\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, (_m, sub: string, sup: string) => {
      const cond = [sup.trim(), sub.trim()].filter(Boolean).join(', ');
      return cond ? `⟦ARROW:→|${cond}⟧` : ' → ';
    })
    .replace(/\\xrightarrow\s*\{([^{}]*)\}/g, (_m, sup: string) => {
      const cond = sup.trim();
      return cond ? `⟦ARROW:→|${cond}⟧` : ' → ';
    })
    .replace(/\\xrightleftharpoons\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, (_m, sub: string, sup: string) => {
      const cond = [sup.trim(), sub.trim()].filter(Boolean).join(', ');
      return cond ? `⟦ARROW:⇌|${cond}⟧` : ' ⇌ ';
    })
    .replace(/\\xrightleftharpoons\s*\{([^{}]*)\}/g, (_m, sup: string) => {
      const cond = sup.trim();
      return cond ? `⟦ARROW:⇌|${cond}⟧` : ' ⇌ ';
    });

  // 3. Unwrap \text{...}, \mathrm{...}, etc. (before & after fractions)
  text = unwrapLatexMacros(text);
  text = convertLatexFractions(text);
  text = unwrapLatexMacros(text);

  // 4. Replace LaTeX arrows, operators, and Greek letters
  text = text
    .replace(/\\(?:longrightarrow|rightarrow|to|mapsto)\b/g, ' → ')
    .replace(/\\(?:rightleftharpoons|leftrightharpoons|leftrightarrow)\b/g, ' ⇌ ')
    .replace(/\\(?:Longrightarrow|Rightarrow|implies)\b/g, ' ⇒ ')
    .replace(/\\(?:Longleftarrow|Leftarrow)\b/g, ' ⇐ ')
    .replace(/\\(?:Longleftrightarrow|Leftrightarrow|iff)\b/g, ' ⇔ ')
    .replace(/\\uparrow\b/g, '↑')
    .replace(/\\downarrow\b/g, '↓')
    .replace(/\\cdot\b/g, '·')
    .replace(/\\times\b/g, '×')
    .replace(/\\div\b/g, ':')
    .replace(/\\pm\b/g, '±')
    .replace(/\\approx\b/g, '≈')
    .replace(/\\(?:neq|ne)\b/g, '≠')
    .replace(/\\(?:leq|le)\b/g, '≤')
    .replace(/\\(?:geq|ge)\b/g, '≥')
    .replace(/\\infty\b/g, '∞')
    .replace(/\\Delta\b/g, 'Δ')
    .replace(/\\Sigma\b/g, 'Σ')
    .replace(/\\alpha\b/g, 'α')
    .replace(/\\beta\b/g, 'β')
    .replace(/\\gamma\b/g, 'γ')
    .replace(/\\delta\b/g, 'δ')
    .replace(/\\epsilon\b/g, 'ε')
    .replace(/\\lambda\b/g, 'λ')
    .replace(/\\mu\b/g, 'μ')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\sigma\b/g, 'σ')
    .replace(/\\omega\b/g, 'ω')
    .replace(/\\Omega\b/g, 'Ω')
    .replace(/\\left\s*([([\]{}|])/g, '$1')
    .replace(/\\right\s*([([\]{}|])/g, '$1')
    .replace(/\\left\./g, '')
    .replace(/\\right\./g, '')
    .replace(/\\(?:quad|qquad|,|;|:|!)\b/g, ' ')
    .replace(/\\%/g, '%');

  // 5. Shorthand reaction arrows with conditions: ->(t°), <->(H2SO4 đặc, t°), →(đpdd)
  text = text
    .replace(/(?:<->|<=>|⇌)\s*\(([^()\n]+)\)/g, (_m, cond: string) => `⟦ARROW:⇌|${cond.trim()}⟧`)
    .replace(/(?:->|→)\s*\(([^()\n]+)\)/g, (_m, cond: string) => `⟦ARROW:→|${cond.trim()}⟧`);

  // 6. Standardize shorthand arrows (=>, <->, <=>, ->)
  text = text
    .replace(/<->|<=>/g, ' ⇌ ')
    .replace(/=>/g, ' ⇒ ')
    .replace(/->/g, ' → ');

  // 7. Standardize common GDPT 2018 thermodynamics & electrochemistry notation
  text = text
    .replace(/Δ([rf])H(?:\^0|\^o|°)?_?298/g, (_m, kind: string) => `Δ⟦SUB:${kind}⟧H°⟦SUB:298⟧`)
    .replace(/Δ([rf])H(?:\^0|\^o|°)/g, (_m, kind: string) => `Δ⟦SUB:${kind}⟧H°`)
    .replace(/Δ([rf])H\b/g, (_m, kind: string) => `Δ⟦SUB:${kind}⟧H`)
    .replace(/E°_([A-Za-zÀ-ỹ0-9]+)/g, (_m, label: string) => `E°⟦SUB:${label}⟧`)
    .replace(/E°pin\b/g, 'E°⟦SUB:pin⟧')
    .replace(/ΣEb\b/g, 'ΣE⟦SUB:b⟧')
    .replace(/\bEb\(/g, 'E⟦SUB:b⟧(')
    .replace(/\bKC\b/g, 'K⟦SUB:C⟧')
    .replace(/\bCM\b/g, 'C⟦SUB:M⟧')
    .replace(/\bM\^n\+/g, 'M⟦SUP:n+⟧');

  // 8. Handle nested subscripts like n_{H_2SO_4} -> ⟦SUB:H2SO4⟧
  text = text.replace(/_\s*\{([^{}]*)\}/g, (_m, inner: string) => {
    const cleanedInner = inner.replace(/_(\d+)/g, '$1').replace(/_\s*\{([^{}]*)\}/g, '$1');
    return `⟦SUB:${cleanedInner.trim()}⟧`;
  });

  // 9. Handle braced superscripts like ^{2-}, ^{3+}, ^{o}, ^{0}
  text = text.replace(/\^\s*\{([^{}]*)\}/g, (_m, inner: string) => {
    return `⟦SUP:${inner.trim()}⟧`;
  });

  // 10. Handle unbraced subscripts including after ° (e.g. m_X, n_1, C_n, H_2, E°_pin)
  text = text.replace(/(?<=[A-Za-z0-9)\]°])_([A-Za-z0-9+\-]+)/g, (_m, sub: string) => {
    return `⟦SUB:${sub}⟧`;
  });

  // 11. Handle unbraced superscripts like ^2-, ^3+, ^o, ^0, ^n+
  text = text.replace(/\^([0-9]*[a-zA-Z]?[+\-]|[+\-][0-9]*|[0-9a-zA-Z°]+)/g, (_m, sup: string) => {
    return `⟦SUP:${sup}⟧`;
  });

  // 12. Clean up any remaining stray LaTeX braces { } that don't belong to code
  text = text.replace(/\{([^{}\n]{1,40})\}/g, '$1');

  // 13. Clean up any stray dollar signs left over
  text = text.replace(/\$/g, '');

  return text;
}

/**
 * Plain-text version (strips markers into clean readable Unicode string for titles/previews)
 */
export function cleanLatexPlainText(raw: string): string {
  return sanitizeLatexToMarkerText(raw)
    .replace(/⟦ARROW:([^|]+)\|([^⟧]+)⟧/g, ' $1 ($2) ')
    .replace(/⟦SUB:([^⟧]+)⟧/g, '($1)')
    .replace(/⟦SUP:([^⟧]+)⟧/g, '^$1');
}

/**
 * Formats a plain text segment (without markers) into proper chemical subscripts & ion superscripts.
 * Supports:
 *  - Formulas: H2SO4 -> H₂SO₄, Fe2(SO4)3 -> Fe₂(SO₄)₃, C6H12O6 -> C₆H₁₂O₆
 *  - Polyatomic & monatomic ions: NO3- -> NO₃⁻, NH4+ -> NH₄⁺, SO42- -> SO₄²⁻, Fe3+ -> Fe³⁺, H+ -> H⁺, OH- -> OH⁻
 */
function renderChemicalSegment(segment: string, keyPrefix: string): React.ReactNode[] {
  // Match:
  //  1) Polyatomic ion charge right after formula+digit: e.g. NO3-, NH4+, MnO4-, SO42-, CO32-, PO43-
  //  2) Monatomic ion charge right after element symbol: e.g. Fe2+, Fe3+, Cu2+, Cl-, Br-, I-, H+, OH-
  //  3) Chemical formula subscripts after letter or ')' or ']': e.g. H2, SO4, (OH)2
  const tokenRegex =
    /(?:(?<=[A-Za-z)\]])\d+(?![.,]\d)(?:[2-9]?[+-](?=\s|$|[.,;:)/]))?)|(?:(?<=[A-Z][a-z]?)(?:[2-9]?[+-])(?=\s|$|[.,;:)/]))/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idxCounter = 0;

  while ((match = tokenRegex.exec(segment)) !== null) {
    const idx = match.index;
    const token = match[0];

    if (idx > lastIndex) {
      nodes.push(segment.slice(lastIndex, idx));
    }

    // Check if combined subscript + ion charge (e.g., "3-" in NO3-, "4+" in NH4+, "42-" in SO42-)
    const subIonMatch = /^(\d+)([2-9]?[+-])$/.exec(token);
    if (subIonMatch) {
      const digits = subIonMatch[1];
      const chargeRaw = subIonMatch[2];
      // Special case: "SO42-" -> digits="42", chargeRaw="-" -> split as sub="4", sup="2−"
      if (digits.length >= 2 && /[2-4]$/.test(digits) && (chargeRaw === '+' || chargeRaw === '-')) {
        const prevSlice = segment.slice(Math.max(0, idx - 4), idx);
        if (/(?:SO|CO|PO|CrO|S2O|SiO|C2O|Cr2O|MnO)$/.test(prevSlice) || /(?:SO|CO|PO|O)$/.test(prevSlice) && digits.endsWith('2') && digits.startsWith('4')) {
          const subPart = digits.slice(0, -1);
          const supDigit = digits.slice(-1);
          nodes.push(<sub key={`${keyPrefix}-sub-${idxCounter++}`}>{subPart}</sub>);
          nodes.push(
            <sup key={`${keyPrefix}-sup-${idxCounter++}`}>{`${supDigit}${chargeRaw.replace('-', '−')}`}</sup>
          );
          lastIndex = idx + token.length;
          continue;
        }
      }
      nodes.push(<sub key={`${keyPrefix}-sub-${idxCounter++}`}>{digits}</sub>);
      nodes.push(<sup key={`${keyPrefix}-sup-${idxCounter++}`}>{chargeRaw.replace('-', '−')}</sup>);
    } else if (/^\d+$/.test(token)) {
      const prevChar = idx > 0 ? segment[idx - 1] : '';
      const beforeWord = segment.slice(Math.max(0, idx - 8), idx);
      const isChemSymbol =
        prevChar === ')' ||
        prevChar === ']' ||
        (/(?:[A-Z][a-z]?)$/.test(beforeWord) &&
          !/(?:lớp|bài|câu|chương|nhóm|chu|kì|kỳ|phút|giờ|tháng|năm|lần|bước|số|ngày|tuần|phần|mục|trang|hình|bảng)$/i.test(
            beforeWord
          ));

      if (isChemSymbol) {
        nodes.push(<sub key={`${keyPrefix}-sub-${idxCounter++}`}>{token}</sub>);
      } else {
        nodes.push(token);
      }
    } else if (/^[2-9]?[+-]$/.test(token)) {
      // Avoid turning "A+B" or "Zn+HCl" or "R-OH" into superscripts:
      // ensure there's no immediately following uppercase word directly joined unless preceded by space
      const prevWord = segment.slice(Math.max(0, idx - 5), idx);
      // Do not treat lone uppercase "C", "A", "B" before "+" as ion in "C+" etc. unless it's a valid ion pattern
      if (/^[+-]$/.test(token) && /(?:^|\s)[A-Z]$/.test(prevWord) && !/(?:^|\s)[HK]$/.test(prevWord)) {
        // Common 1-letter ions: H+, K+, F-, I-
        if (!/(?:^|\s)[FI]$/.test(prevWord)) {
          nodes.push(token);
          lastIndex = idx + token.length;
          continue;
        }
      }
      nodes.push(
        <sup key={`${keyPrefix}-ion-${idxCounter++}`}>{token.replace('-', '−')}</sup>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = idx + token.length;
  }

  if (lastIndex < segment.length) {
    nodes.push(segment.slice(lastIndex));
  }

  return nodes;
}

/**
 * Parses a string containing ⟦ARROW:...⟧, ⟦SUB:...⟧, ⟦SUP:...⟧, and standard chemical formulas into React nodes.
 */
export function renderChemNodes(rawText: string, keyPrefix = 'chem'): React.ReactNode[] {
  if (!rawText) return [];
  const prepared = sanitizeLatexToMarkerText(rawText);

  const markerRegex = /⟦(ARROW|SUB|SUP):([^⟧]+)⟧/g;
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let mIdx = 0;

  while ((match = markerRegex.exec(prepared)) !== null) {
    const idx = match.index;
    const kind = match[1];
    const content = match[2];

    if (idx > lastIndex) {
      result.push(...renderChemicalSegment(prepared.slice(lastIndex, idx), `${keyPrefix}-seg-${mIdx}`));
    }

    if (kind === 'ARROW') {
      const pipeIdx = content.indexOf('|');
      const glyph = pipeIdx >= 0 ? content.slice(0, pipeIdx) : '→';
      const cond = pipeIdx >= 0 ? content.slice(pipeIdx + 1) : '';
      result.push(
        <span key={`${keyPrefix}-arr-${mIdx}`} className="chem-arrow">
          {cond && (
            <span className="chem-arrow-cond">
              {renderChemicalSegment(cond, `${keyPrefix}-acond-${mIdx}`)}
            </span>
          )}
          <span className="chem-arrow-glyph" aria-label={cond ? `phản ứng (${cond})` : 'tạo thành'}>
            {glyph === '⇌' ? '⇌' : '⟶'}
          </span>
        </span>
      );
    } else if (kind === 'SUB') {
      result.push(
        <sub key={`${keyPrefix}-msub-${mIdx}`}>
          {renderChemicalSegment(content, `${keyPrefix}-inner-${mIdx}`)}
        </sub>
      );
    } else {
      const supFormatted = content === 'o' || content === '0' ? '°' : content.replace(/-/g, '−');
      if (supFormatted === '°') {
        result.push('°');
      } else {
        result.push(<sup key={`${keyPrefix}-msup-${mIdx}`}>{supFormatted}</sup>);
      }
    }

    mIdx++;
    lastIndex = idx + match[0].length;
  }

  if (lastIndex < prepared.length) {
    result.push(...renderChemicalSegment(prepared.slice(lastIndex), `${keyPrefix}-tail`));
  }

  return result;
}

/**
 * Recursively transforms string children inside React elements using renderChemNodes.
 */
function transformReactChildren(children: React.ReactNode, keyPrefix = 'node'): React.ReactNode {
  return React.Children.map(children, (child, index) => {
    if (typeof child === 'string') {
      return (
        <React.Fragment key={`${keyPrefix}-${index}`}>
          {renderChemNodes(child, `${keyPrefix}-${index}`)}
        </React.Fragment>
      );
    }
    if (React.isValidElement<{ children?: React.ReactNode }>(child) && child.props.children) {
      return React.cloneElement(child, {
        ...child.props,
        children: transformReactChildren(child.props.children, `${keyPrefix}-${index}`),
      });
    }
    return child;
  });
}

export function ChemText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  if (!text) return null;
  return <span className={`chem-formula ${className}`}>{renderChemNodes(text, 'ct')}</span>;
}

/**
 * Markdown renderer for AI Tutor responses & Chemistry content that cleans LaTeX
 * and renders textbook-grade chemical formulas, ions, thermodynamic terms, and stacked arrows.
 */
export function ChemMarkdown({ content }: { content: string }) {
  if (!content) return null;
  const prepared = sanitizeLatexToMarkerText(content);

  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => <p className="leading-relaxed">{transformReactChildren(children, 'p')}</p>,
        li: ({ children }) => <li className="leading-relaxed">{transformReactChildren(children, 'li')}</li>,
        strong: ({ children }) => <strong>{transformReactChildren(children, 'strong')}</strong>,
        em: ({ children }) => <em>{transformReactChildren(children, 'em')}</em>,
        code: ({ children }) => (
          <code className="px-1.5 py-0.5 rounded bg-sky-100/80 dark:bg-slate-700/80 font-mono text-[0.9em] text-sky-900 dark:text-cyan-200 chem-formula">
            {transformReactChildren(children, 'code')}
          </code>
        ),
        h1: ({ children }) => <h1>{transformReactChildren(children, 'h1')}</h1>,
        h2: ({ children }) => <h2>{transformReactChildren(children, 'h2')}</h2>,
        h3: ({ children }) => <h3>{transformReactChildren(children, 'h3')}</h3>,
        h4: ({ children }) => <h4>{transformReactChildren(children, 'h4')}</h4>,
        td: ({ children }) => <td>{transformReactChildren(children, 'td')}</td>,
        th: ({ children }) => <th>{transformReactChildren(children, 'th')}</th>,
        blockquote: ({ children }) => (
          <blockquote className="not-italic border border-sky-200 dark:border-slate-700 bg-sky-50/70 dark:bg-slate-800/60 rounded-xl px-4 py-2.5">
            {transformReactChildren(children, 'bq')}
          </blockquote>
        ),
      }}
    >
      {prepared}
    </ReactMarkdown>
  );
}

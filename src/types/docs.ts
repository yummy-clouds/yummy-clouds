export type CodeLanguage = 'kofi' | 'bash' | 'powershell' | 'text';

export interface OSTabItem {
  id: string;
  label: string;
  language: 'bash' | 'powershell';
  code: string;
  note?: string;
}

export interface TableRow {
  cells: string[];
  codeColumns?: number[];
}

export interface FeatureCardItem {
  title: string;
  badge?: string;
  code?: string;
  description: string;
}

export interface ListItem {
  label: string;
  code?: string;
  description: string;
}

export type DocBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'code';
      language: CodeLanguage;
      title?: string;
      code: string;
      output?: string;
    }
  | {
      type: 'os-tabs';
      title?: string;
      tabs: OSTabItem[];
    }
  | {
      type: 'table';
      columns: string[];
      rows: TableRow[];
    }
  | {
      type: 'cards';
      items: FeatureCardItem[];
    }
  | {
      type: 'callout';
      variant: 'info' | 'tip' | 'note';
      title: string;
      text: string;
    }
  | {
      type: 'list';
      items: ListItem[];
    };

export interface DocSection {
  id: string;
  title: string;
  group: string;
  summary: string;
  blocks: DocBlock[];
}

export interface ProductHighlight {
  label: string;
  value: string;
  description: string;
}

export interface ProductDoc {
  id: string;
  name: string;
  fullName: string;
  tagline: string;
  category: string;
  status: 'Active' | 'Beta' | 'Coming Soon';
  badges: string[];
  highlights: ProductHighlight[];
  sections: DocSection[];
}

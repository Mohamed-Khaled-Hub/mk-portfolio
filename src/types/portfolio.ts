export type ContactKind = 'text' | 'email' | 'phone' | 'url'

export type ContactItem =
    | { label: string; value: string; kind: 'text' }
    | { label: string; value: string; kind: Exclude<ContactKind, 'text'> }

export type ContactKind = 'text' | 'email' | 'phone' | 'url'

export type ContactIconName =
    | 'location'
    | 'phone'
    | 'email'
    | 'linkedin'
    | 'github'
    | 'availability'
    | 'military'

export type ContactItem = {
    label: string
    value: string
    kind: ContactKind
    icon?: ContactIconName
}

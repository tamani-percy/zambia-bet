export interface SelectionInterface {
    id: number
    name: string
    odds: number
    suspended?: boolean
}

export interface OddsCardInterface {
    id: number

    eventName: string
    eventLocation: string
    eventDescription?: string
    eventTime: string
    live: boolean
    tag: TagInterface
    market: MarketInterface
    selections: SelectionInterface[]
    badgeIcon?: string
    badgeColor?: string
}

export interface TagInterface {
    id: number
    name: string
    type: TagType
    icon?: string
}

export interface MarketInterface {
    id: number
    name: string
    code: string
}

export enum TagType {
    SPORT = "SPORT",
    ECONOMY = "ECONOMY",
    WEATHER = "WEATHER",
    ESPORT = "ESPORT",
    CASINO = "CASINO",
    POLITICS = "POLITICS",
    FINANCE = "FINANCE",
    ENTERTAINMENT = "ENTERTAINMENT"
}

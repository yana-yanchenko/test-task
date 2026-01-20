// ============================================
// BASE ENTITY
// ============================================

export interface BaseEntity {
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy?: string;
    updatedBy?: string;
    deleted: boolean;
    deletedAt?: string;
    deletedBy?: string;
}

// ============================================
// POKEMON TCG CARD
// ============================================

export interface PokemonTcgCard extends BaseEntity {
    name: string;
    setId: string;
    rarity: string;
    isTrainer: boolean;
    hasAbility: boolean;
    src: string;
}

// ============================================
// POKEMON TCG ACCOUNT
// ============================================

export interface PokemonTcgAccount extends BaseEntity {
    level: number;

    // Currencies
    pokemonGold: number;
    shinedust: number;
    shopTickets: number;
    tradeTokens: number;

    // Consumables (Hourglasses)
    packHourglasses: number;
    wonderHourglasses: number;
    eventHourglasses: number;
    tradeHourglasses: number;

    // Relations
    inventory?: PokemonTcgAccountCard[];
    cards?: PokemonTcgCard[];

    // UI Extra
    price?: string;
    stats?: {
        totalCards: number;
        totalShiny: number;
        days: number;
        crownCards: number;
        threeStarCards: number;
        twoStarCards: number;
        oneStarCards: number;
        twoStarShinyCards: number;
        oneStarShinyCards: number;
        abilityCards: number;
        trainerCards: number;
        promoCards: number;
    };
}

// ============================================
// POKEMON TCG ACCOUNT CARD (Join Table)
// ============================================

export interface PokemonTcgAccountCard {
    id: string;
    accountId: string;
    cardId: string;
    quantity: number;

    // Relations
    account?: PokemonTcgAccount;
    card?: PokemonTcgCard;
}

// ============================================
// OFFER
// ============================================

export interface Offer extends BaseEntity {
    // Game type
    gameTypeId?: string;
    gameType?: string;

    // Pricing
    currency: unknown;
    amountCents: number;

    // Status
    status: 'active' | 'sold';

    // account identifier
    accountId?: string;
}

export type AccountWithOffer = PokemonTcgAccount & Partial<Offer>;
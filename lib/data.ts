export const baseEntityDefaults = {
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    deleted: false,
};

export const accountData = {
    ...baseEntityDefaults,
    id: "PG-VOYJJ",
    level: 50,
    pokemonGold: 1000,
    shinedust: 1250,
    shopTickets: 500,
    tradeTokens: 5,
    packHourglasses: 15,
    wonderHourglasses: 8,
    eventHourglasses: 20,
    tradeHourglasses: 10,
    price: "104.40 $",
    stats: {
        totalCards: 100,
        totalShiny: 49,
        days: 120,
        crownCards: 2,
        threeStarCards: 12,
        twoStarCards: 25,
        oneStarCards: 61,
        twoStarShinyCards: 5,
        oneStarShinyCards: 44,
        abilityCards: 10,
        trainerCards: 15,
        promoCards: 3
    }
};

export const cardData = [
    { ...baseEntityDefaults, id: "card-1", name: "Pikachu", setId: "base1", rarity: "5", isTrainer: false, hasAbility: true, src: "/images/B1a-084.png" },
    { ...baseEntityDefaults, id: "card-2", name: "Charmander", setId: "base1", rarity: "1", isTrainer: false, hasAbility: false, src: "/images/B1a-008.png" },
    { ...baseEntityDefaults, id: "card-3", name: "Mewtwo", setId: "base1", rarity: "4", isTrainer: false, hasAbility: true, src: "/images/B1a-103.png" },
    { ...baseEntityDefaults, id: "card-4", name: "Squirtle", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-007.png" },
    { ...baseEntityDefaults, id: "card-5", name: "Bulbasaur", setId: "base1", rarity: "3", isTrainer: false, hasAbility: false, src: "/images/B1a-013.png" },
    { ...baseEntityDefaults, id: "card-6", name: "Vulpix", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-012.png" },
    { ...baseEntityDefaults, id: "card-7", name: "Geodude", setId: "base1", rarity: "3", isTrainer: false, hasAbility: false, src: "/images/B1a-022.png" },
    { ...baseEntityDefaults, id: "card-8", name: "Sandshrew", setId: "base1", rarity: "1", isTrainer: false, hasAbility: false, src: "/images/B1a-011.png" },
    { ...baseEntityDefaults, id: "card-9", name: "Diglett", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-021.png" },
    { ...baseEntityDefaults, id: "card-10", name: "Meowth", setId: "base1", rarity: "3", isTrainer: false, hasAbility: false, src: "/images/B1a-023.png" },
    { ...baseEntityDefaults, id: "card-11", name: "Psyduck", setId: "base1", rarity: "4", isTrainer: false, hasAbility: false, src: "/images/B1a-026.png" },
    { ...baseEntityDefaults, id: "card-12", name: "Machop", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-042.png" },
    { ...baseEntityDefaults, id: "card-13", name: "Abra", setId: "base1", rarity: "5", isTrainer: false, hasAbility: false, src: "/images/B1a-073.png" },
    { ...baseEntityDefaults, id: "card-14", name: "Gastly", setId: "base1", rarity: "3", isTrainer: false, hasAbility: false, src: "/images/B1a-081.png" },
    { ...baseEntityDefaults, id: "card-15", name: "Onix", setId: "base1", rarity: "1", isTrainer: false, hasAbility: false, src: "/images/B1a-006.png" },
    { ...baseEntityDefaults, id: "card-16", name: "Drowzee", setId: "base1", rarity: "4", isTrainer: false, hasAbility: false, src: "/images/B1a-087.png" },
    { ...baseEntityDefaults, id: "card-17", name: "Pidgey", setId: "base1", rarity: "5", isTrainer: false, hasAbility: false, src: "/images/P-B-021.png" },
    { ...baseEntityDefaults, id: "card-18", name: "Rattata", setId: "base1", rarity: "5", isTrainer: false, hasAbility: false, src: "/images/P-B-024.png" },
    { ...baseEntityDefaults, id: "card-19", name: "Spearow", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-027.png" },
    { ...baseEntityDefaults, id: "card-20", name: "Ekans", setId: "base1", rarity: "1", isTrainer: false, hasAbility: false, src: "/images/B1a-028.png" },
    { ...baseEntityDefaults, id: "card-21", name: "Sandslash", setId: "base1", rarity: "3", isTrainer: false, hasAbility: false, src: "/images/B1a-041.png" },
    { ...baseEntityDefaults, id: "card-22", name: "Nidoran", setId: "base1", rarity: "4", isTrainer: false, hasAbility: false, src: "/images/B1a-046.png" },
    { ...baseEntityDefaults, id: "card-23", name: "Nidorina", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-047.png" },
    { ...baseEntityDefaults, id: "card-24", name: "Nidoqueen", setId: "base1", rarity: "5", isTrainer: false, hasAbility: false, src: "/images/B1a-066.png" },
    { ...baseEntityDefaults, id: "card-25", name: "Nidoran M", setId: "base1", rarity: "3", isTrainer: false, hasAbility: false, src: "/images/B1a-067.png" },
    { ...baseEntityDefaults, id: "card-26", name: "Nidorino", setId: "base1", rarity: "1", isTrainer: false, hasAbility: false, src: "/images/B1a-068.png" },
    { ...baseEntityDefaults, id: "card-27", name: "Nidoking", setId: "base1", rarity: "4", isTrainer: false, hasAbility: false, src: "/images/B1a-071.png" },
    { ...baseEntityDefaults, id: "card-28", name: "Clefairy", setId: "base1", rarity: "2", isTrainer: false, hasAbility: false, src: "/images/B1a-072.png" },
];

export const accountsData = [
    {
        ...accountData,
        gameTypeId: "tcg-pocket",
        gameType: "Pokemon TCG Pocket",
        currency: "USD",
        amountCents: 10440,
        status: "active" as const,
        cards: [...cardData]
    },
    {
        ...accountData,
        id: "CB-99123",
        price: "89.00 $",
        amountCents: 8900,
        status: "active" as const,
        level: 45,
        stats: {
            ...accountData.stats,
            totalCards: 50,
            totalShiny: 20,
        },
        cards: cardData.slice(0, 18).map((c, i) => ({ ...c, id: "cb-99123-" + i }))
    },
    {
        ...accountData,
        id: "CB-77440",
        price: "125.60 $",
        amountCents: 12560,
        status: "active" as const,
        level: 55,
        stats: {
            ...accountData.stats,
            totalCards: 80,
            totalShiny: 35,
        },
        cards: cardData.slice(5, 23).map((c, i) => ({ ...c, id: "cb-77440-" + i }))
    },
    {
        ...accountData,
        id: "XY-10001",
        price: "45.00 $",
        amountCents: 4500,
        status: "active" as const,
        level: 30,
        stats: { ...accountData.stats, totalCards: 30, totalShiny: 10 },
        cards: cardData.slice(0, 6).map((c, i) => ({ ...c, id: "xy-10001-" + i }))
    },
    {
        ...accountData,
        id: "XY-10002",
        price: "60.00 $",
        amountCents: 6000,
        status: "active" as const,
        level: 35,
        stats: { ...accountData.stats, totalCards: 40, totalShiny: 15 },
        cards: cardData.slice(6, 12).map((c, i) => ({ ...c, id: "xy-10002-" + i }))
    },
    {
        ...accountData,
        id: "XY-10003",
        price: "75.00 $",
        amountCents: 7500,
        status: "active" as const,
        level: 40,
        stats: { ...accountData.stats, totalCards: 45, totalShiny: 18 },
        cards: cardData.slice(12, 18).map((c, i) => ({ ...c, id: "xy-10003-" + i }))
    },
    {
        ...accountData,
        id: "XY-10004",
        price: "110.00 $",
        amountCents: 11000,
        status: "active" as const,
        level: 50,
        stats: { ...accountData.stats, totalCards: 70, totalShiny: 30 },
        cards: cardData.slice(18, 24).map((c, i) => ({ ...c, id: "xy-10004-" + i }))
    },
    {
        ...accountData,
        id: "XY-10005",
        price: "95.00 $",
        amountCents: 9500,
        status: "active" as const,
        level: 45,
        stats: { ...accountData.stats, totalCards: 55, totalShiny: 22 },
        cards: cardData.slice(0, 6).map((c, i) => ({ ...c, id: "xy-10005-" + i }))
    },
    {
        ...accountData,
        id: "XY-10006",
        price: "130.00 $",
        amountCents: 13000,
        status: "active" as const,
        level: 60,
        stats: { ...accountData.stats, totalCards: 85, totalShiny: 40 },
        cards: cardData.slice(6, 12).map((c, i) => ({ ...c, id: "xy-10006-" + i }))
    }
];

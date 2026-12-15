export type Location = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: Array<
        {
            encounter_method: {
                name: string;
                url: string;
            };
            version_details: Array<
                {
                    rate: number;
                    version: {
                        name: string;
                        url: string;
                    };
                }
            >;
        }
    >;
    location: {
        name: string;
        url: string;
    };
    names: Array<
        {
            name: string;
            language: {
                name: string;
                url: string;
            };
        }
    >;
    pokemon_encounters: Array<
        {
            pokemon: {
                name: string;
                url: string;
            };
            version_details: Array<
                {
                    version: {
                        name: string;
                        url: string;
                    };
                    max_chance: number;
                    encounter_details: Array<
                        {
                            min_level: number;
                            max_level: number;
                            chance: number;
                            method: {
                                name: string;
                                url: string;
                            };
                            condition_values: Array<
                                {
                                    name: string;
                                    url: string;
                                }
                            >;
                            pokemon_details?: {
                                min_perfect_ivs?: number;
                                always_shiny: boolean;
                                never_shiny: boolean;
                                is_alpha: boolean;
                            };
                        }
                    >;
                }
            >;
        }
    >;
};
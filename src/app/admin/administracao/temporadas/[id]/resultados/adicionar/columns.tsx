'use client';

import {Fields} from "@/components/client/forms/create-form";
import {getCitiesOptions} from "@/services/server/location";
import {z} from "zod";

export const addSeasonResultsFields: Fields = [
    [
        {
            type: "relationship",
            field: "cityId",
            label: "Cidade",
            loadField: getCitiesOptions
        }
    ]
];


export const seasonResultValidation = z.object({
    cityId: z.string({ required_error: "Cidade é obrigatória" }),
    seasonId: z.string({ required_error: "Temporada é obrigatória" })
});
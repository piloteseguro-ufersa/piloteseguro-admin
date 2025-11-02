'use server'

import { prisma } from '@/lib/prisma';
import { error, success } from "@/lib/utils";

export async function getSeasonAwardByUser(userId: string) {
    try {
        const seasonAward = await prisma.seasonAward.findFirst({
          where: {
            userId
          }
        });
    
        return seasonAward;
      } catch (error) {
        console.error("Erro ao buscar o premio temporada:", error);
        throw new Error("Erro ao buscar o premio temporada ");
      }
}

export async function getSeasonAwardByUserSeason(userId: string, seasonId: string) {
    try {
        const seasonAward = await prisma.seasonAward.findFirst({
          where: {
            userId,
            seasonId
          }
        });
    
        return seasonAward;
      } catch (error) {
        console.error("Erro ao buscar o premio temporada:", error);
        throw new Error("Erro ao buscar o premio temporada ");
      }
}

export async function getSeasonAwardById(seasonAwardId: string) {
    try {
        const seasonAward = await prisma.seasonAward.findUnique({
          where: {
            id: seasonAwardId
          }
        });
    
        return seasonAward;
      } catch (error) {
        console.error("Erro ao buscar o premio temporada:", error);
        throw new Error("Erro ao buscar o premio temporada ");
      }
}

export async function confirmSeasonAward(seasonAwardId: string) {
    try {
        const updatedSeasonAward = await prisma.seasonAward.update({
          data: {
            confirm: true,
          },
          where: {
            id: seasonAwardId,
          },
        });
        
        console.log("Atualização bem-sucedida:", updatedSeasonAward);

        return updatedSeasonAward
      } catch (error) {
        console.error("Erro ao atualizar o prêmio da temporada:", error);
      }
}


export async function givePrize(userId: string, seasonId: string) {
  
    // Verifica se o usuário já recebeu o prêmio
    const existingAward = await getSeasonAwardByUserSeason(userId, seasonId);
    
    if(existingAward)
        return error("Erro ao Entregar Prêmio!", `Usuário já recebeu o prêmio desta temporada.`);
    
        return prisma.seasonAward.create({
            data: {
                userId,
                seasonId,
                confirm: true,
            }
        }).then((seasonAward) => {
            return success("Sucesso!", `Prêmio entregue com sucesso!`)
        })
            .catch((reason)=> {
                return error("Erro ao Finalizar!", `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`)
            });
  
}
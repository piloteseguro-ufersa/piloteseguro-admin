'use server'
import {prisma} from "@/lib/prisma";
import {success, error} from "@/lib/utils";
import {Season} from "@prisma/client";
import {getScoresByCityAndState} from "@/services/server/score";


export async function createSeason(data: { courseId: string, startDate: Date, endDate: Date, createdById: string }){
    return prisma.season.create({
        data
    })
        .then((season) => {
            return success("Sucesso ao cadastrar!", `Temporada cadastrada com sucesso!`)
        })
        .catch((reason)=> {
            return error("Erro ao cadastrar!", `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`)
        });
}


export async function getAllSeasons() {
    const seasons = await prisma.season.findMany({
        include: {
            course: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
    
    return seasons.map(season => ({
        ...season,
        isActive: season.startDate <= new Date() && season.endDate >= new Date()
    }));
}

export async function getAllActiveSeasons(){
    return prisma.season.findMany({
        where: {
            startDate: {
                lte: new Date()
            },
            endDate: {
                gte: new Date()
            }
        },
        include: {
            course: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
}

export async function getActiveSeasonByCourse(courseId: string){
    return prisma.season.findFirst({
        where: {
            courseId,
            startDate: {
                lte: new Date()
            },
            endDate: {
                gte: new Date()
            }
        },
        include: {
            course: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
}

export async function getSeasonById(id: string){
    return prisma.season.findUnique({
        where: {
            id
        },
        include: {
            course: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
}

export async function updateSeason(data: Season){
    
    return prisma.season.update({
        where: {
            id: data.id
        },
        data
    })
        .then((season) => {
            return success("Sucesso!", `Temporada Alterada com Sucesso!`)
        })
        .catch((reason)=> {
            return error("Erro ao Editar!", `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`)
        });;
}


export async function endSeason(id: string){
    return prisma.season.update({
        where: {
            id
        },
        data: {
            endDate: new Date()
        }
    })
        .then((season) => {
            return success("Sucesso!", `Temporada finalizada com sucesso!`)
        })
        .catch((reason)=> {
            return error("Erro ao Finalizar!", `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`)
        });
}

export async function SeasonResultExists(seasonId: string){
    return prisma.seasonResultFrozen.findFirst({
        where: {
            seasonId
        }
    })
        .then((seasonResult) => {
            return !!seasonResult
        })
        .catch((reason)=> {
            return error("Erro ao verificar!", `Reason: ${JSON.stringify(reason.meta)}. ${reason.code}`)
        });
}

export async function getSeasonResultsFrozen() {
    return prisma.seasonResultFrozen.findMany({
        include: {
            season: true,
            createdBy: {
                select: {
                    person: {
                        select: {
                            name: true
                        }
                    }    
                }
            },
            city: true,
            _count: {
                select: {
                    seasonResultsMotoboysFrozen: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
}

export async function createSeasonResultsFrozen(data: any) {
    
    const seasonResultExists = await SeasonResultExists(data.seasonId);
    
    if (seasonResultExists)
        return error("Erro ao criar resultados!", "Já existem resultados nesta temporada para a cidade selecionada.");
    
    const positions = await getScoresByCityAndState(null, data.cityId);
    
    if (!positions || positions.length === 0)
        return error("Erro ao criar resultados!", "Não existem pontuações para a cidade selecionada.");
    
    const response = await prisma.$transaction(
        async (tx) =>{
            const seasonResult = await tx.seasonResultFrozen.create({
                data: {
                    seasonId: data.seasonId,
                    cityId: data.cityId,
                }
            });
            
            const seasonResultsMotoboysFrozen = await tx.seasonResultMotoboyFrozen.createMany({
                data: positions.map((position, index) => ({
                    seasonResultFrozenId: seasonResult.id,
                    userId: position.id,
                    position: index + 1,
                    score: position.totalScore,
                    createdById: data.createdById
                }))
            });
            
        }
    );
    
    return success("Sucesso!", "Resultados criados com sucesso!");
}

export async function getResultsMotoboysBySeasonResultId(seasonResultFrozenId: string) {
    return prisma.seasonResultMotoboyFrozen.findMany({
        where: {
            seasonResultFrozenId
        },
        include: {
            user: {
                select: {
                    id: true,
                    person: {
                        select: {
                            name: true
                        }
                    },
                    seasonAwards: {
                        where: {
                            season: {
                                id: (await prisma.seasonResultFrozen.findUnique({
                                    where: { id: seasonResultFrozenId },
                                    select: { seasonId: true }
                                }))?.seasonId
                            }
                        },
                    }
                }
            },
            seasonResultFrozen: {
                select: {
                    city: {
                        select: {
                            id: true,
                            name: true
                        }
                    },
                    season: {
                        select: {
                            id: true,
                            startDate: true,
                            endDate: true
                        }
                    }
                }
            }
        },
        orderBy: {
            position: 'asc'
        }
    });
}
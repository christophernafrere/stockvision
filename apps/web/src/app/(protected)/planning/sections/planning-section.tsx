"use client";
import { useEffect } from "react";
import styled from "styled-components";
import { getWeekPlanning } from "@/lib/date-and-fn";
import DayCardGrid from "../components/day-card-grid";
import DayCardList from "../components/day-card-list";
import { useAuth } from "@/context/auth-context";

import { mockPlanning } from "../mock-planning";

export default function PlanningSection({
    periodicity,
    selectedPeriod,
}: {
    periodicity: "weekly" | "monthly" | "leave";
    selectedPeriod: Date;
}) {
    const { apiFetch } = useAuth();
    useEffect(() => {
        (async () => {
            await apiFetch(
                `https://christopher.tail891f2f.ts.net/api/api/planning/${
                    {
                        weekly: `week/51`,
                        monthly: `month/51`,
                        leave: `leave/51`,
                    }[periodicity]
                }`,
            );

            return [];
        })();
    }, [apiFetch, periodicity]);
    return (
        <Container>
            <div className="top">
                <h2>
                    Planning
                    {
                        {
                            weekly: " de la semaine",
                            monthly: " du mois",
                            leave: " des congés",
                        }[periodicity]
                    }
                </h2>

                <p>
                    {selectedPeriod.toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                    })}
                </p>
            </div>

            {
                {
                    weekly: (
                        <PlanningWeeklyList>
                            {getWeekPlanning(new Date(), mockPlanning).map(
                                (day, i) => (
                                    <DayCardList key={i} data={day} />
                                ),
                            )}
                        </PlanningWeeklyList>
                    ),
                    monthly: (
                        <PlanningGrid>
                            {mockPlanning.map((d, i) => (
                                <DayCardGrid dayData={d} key={i} />
                            ))}
                        </PlanningGrid>
                    ),
                    leave: " des congés",
                }[periodicity]
            }
        </Container>
    );
}

const Container = styled.div`
    .top {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;

        margin-bottom: var(--space-lg);
        h2 {
            margin: 0;
        }
    }
`;

const PlanningGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    width: 100%;
    border-collapse: collapse;
    gap: var(--space-md);
`;

const PlanningWeeklyList = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
`;

"use client";

import { useState } from "react";
import styled from "styled-components";
import PlanningSection from "./sections/planning-section";
import ModulationSection from "./sections/modulation-section";

type Periodicity = "weekly" | "monthly" | "leave";

export default function PlanningPage() {
    const [periodicity, setPeriodicity] = useState<Periodicity>("weekly");
    const [selectedPeriod] = useState(() => new Date());

    return (
        <Main>
            <PeriodicityTabs aria-label="Période du planning">
                <PeriodicityButton
                    type="button"
                    $active={periodicity === "weekly"}
                    onClick={() => setPeriodicity("weekly")}
                >
                    Semaine
                </PeriodicityButton>
                <PeriodicityButton
                    type="button"
                    $active={periodicity === "monthly"}
                    onClick={() => setPeriodicity("monthly")}
                >
                    Mois
                </PeriodicityButton>
                <PeriodicityButton
                    type="button"
                    $active={periodicity === "leave"}
                    onClick={() => setPeriodicity("leave")}
                >
                    Congés
                </PeriodicityButton>
            </PeriodicityTabs>

            <ModulationSection selectedPeriodicity={periodicity} />

            <PlanningSection
                periodicity={periodicity}
                selectedPeriod={selectedPeriod}
            />
        </Main>
    );
}

const Main = styled.main`
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    padding: var(--space-lg);
`;

const PeriodicityTabs = styled.div`
    display: flex;
    gap: var(--space-sm);
`;

const PeriodicityButton = styled.button<{ $active: boolean }>`
    padding: 10px 14px;
    border: 1px solid ${({ $active }) => ($active ? "#b70011" : "#d8d8d8")};
    border-radius: 999px;
    background: ${({ $active }) => ($active ? "#b70011" : "transparent")};
    color: ${({ $active }) => ($active ? "white" : "#5c403c")};
    cursor: pointer;
`;

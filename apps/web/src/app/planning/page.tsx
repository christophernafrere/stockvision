"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import styled from "styled-components";
import { formatMonth } from "@/lib/date-and-fn";
import ModulationSection from "./sections/modulation-section";
import PlanningSection from "./sections/planning-section";

export default function Page() {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedPeriodicity, setSelectedPeriodicity] = useState<
        "weekly" | "monthly" | "leave"
    >("weekly");
    return (
        <Main>
            <TopPage>
                <h1>Mon Planning</h1>
                <MonthSelector>
                    <MonthSelectorButton
                        onClick={() => {
                            setSelectedDate((d) => {
                                const newDate = new Date(d);

                                newDate.setMonth(d.getMonth() - 1);

                                return newDate;
                            });
                        }}
                    >
                        <ChevronLeft size={24} />
                    </MonthSelectorButton>
                    {formatMonth(selectedDate)}
                    <MonthSelectorButton
                        onClick={() => {
                            setSelectedDate((d) => {
                                const newDate = new Date(d);

                                newDate.setMonth(d.getMonth() + 1);

                                return newDate;
                            });
                        }}
                    >
                        <ChevronRight size={24} />
                    </MonthSelectorButton>
                </MonthSelector>
            </TopPage>

            <PeriodSelector>
                <PeriodButton
                    onClick={() => setSelectedPeriodicity("weekly")}
                    $selected={selectedPeriodicity == "weekly"}
                >
                    Cette semaine
                </PeriodButton>
                <PeriodButton
                    onClick={() => setSelectedPeriodicity("monthly")}
                    $selected={selectedPeriodicity == "monthly"}
                >
                    Mois
                </PeriodButton>
                <PeriodButton
                    onClick={() => setSelectedPeriodicity("leave")}
                    $selected={selectedPeriodicity == "leave"}
                >
                    Congés
                </PeriodButton>
            </PeriodSelector>
            <ModulationSection
                selectedDate={selectedDate}
                selectedPeriodicity={selectedPeriodicity}
            />

            <PlanningSection
                periodicity={selectedPeriodicity}
                selectedPeriod={selectedDate}
            />

            <SubText> Planning mis à jour il y a x minutes</SubText>
        </Main>
    );
}

const Main = styled.main`
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
`;

const TopPage = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: var(--space-sm);
    padding: var(--space-sm);
    background-color: #faf8ff;
    box-shadow: 0 1px 5px #00000057;
    h1 {
        font-size: var(--text-h1);
    }
`;
const MonthSelector = styled.div`
    padding: var(--space-xs);
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    background-color: white;
    border: 1px solid rgba(230, 189, 184, 0.3);
    border-radius: 18px;
    box-shadow: 0 1px 2 rgba(0, 0, 0, 0.05);
`;
const MonthSelectorButton = styled.button`
    padding: 0;
    border: none;
    background-color: transparent;
`;

const PeriodSelector = styled.div`
    border: 1px solid #e2e7ff;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #e2e7ff;
    padding: var(--space-sm);
    box-sizing: border-box;
    border-radius: 24px;
`;

const PeriodButton = styled.button<{ $selected: boolean }>`
    background-color: ${({ $selected }) => ($selected ? "white" : "transparent")};
    border: none;
    padding: var(--space-xs) var(--space-md);
    color: ${({ $selected }) => ($selected ? "#B70011" : "#5C403C")};
    font-weight: 600;
    box-shadow: ${({ $selected }) => $selected && "0 1px 2px black"};
    border-radius: 24px;
`;

const SubText = styled.p`
    color: #5c403c99;
    text-align: center;
`;

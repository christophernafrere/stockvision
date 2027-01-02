"use client";

import AuthGuard from "@/components/auth-guard";
import DayDataSection from "@/components/home/day-data-section";
import DaySelector from "@/components/home/day-selector";
import ScanDaySection from "@/components/home/scan-day-section";
import { SelectedDayProvider } from "@/context/selected-day";
import Colors from "@/lib/color";
import styled from "styled-components";
import HourManagementSection from "./hour-management";

export default function HomePage() {
    return (
        <AuthGuard>
            <Main>
                <SelectedDayProvider>
                    <h1>Bonjour Thomas</h1>
                    <DaySelector />
                    <DayDataSection />
                    <ScanDaySection />
                    <HourManagementSection />
                </SelectedDayProvider>
            </Main>
        </AuthGuard>
    );
}

const Main = styled.main`
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    padding: var(--space-lg);

    section {
        box-sizing: border-box;
        border: 3px solid white;
        border-radius: 16px;
        background-color: white;
        box-shadow: 0 2px 8px ${Colors.text.black}22;
        padding: var(--space-lg);
    }
`;

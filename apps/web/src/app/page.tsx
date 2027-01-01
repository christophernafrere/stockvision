"use client";
import DaySelector from "@/components/home/day-selector";
import DayDataSection from "@/components/home/day-data-section";
import { SelectedDayProvider } from "@/context/selected-day";
import Colors from "@/lib/color";
import styled from "styled-components";
import ScanDaySection from "@/components/home/scan-day-section";
import HourManagementSection from "./hour-management";
import { useEffect } from "react";
import { useAuth } from "@/context/auth-context";

export default function Home() {
    const { apiFetch } = useAuth();
    useEffect(() => {
        const testFetch = async () => {
            const response = await apiFetch(
                "https://christopher.tail891f2f.ts.net/api/user/me",
            );

            const data = await response.json();

            console.log(data);
        };

        testFetch();
    }, []);
    return (
        <Main>
            <SelectedDayProvider>
                <h1>Bonjour Thomas</h1>
                <DaySelector />
                <DayDataSection />
                <ScanDaySection />
                <HourManagementSection />
            </SelectedDayProvider>
        </Main>
    );
}

const Main = styled.main`
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    section {
        box-shadow: 0 2px 8px ${Colors.text.black}22;
        border: 3px solid white;
        border-radius: 16px;
        padding: var(--space-lg);
        background-color: white;
        box-sizing: border-box;
    }
`;

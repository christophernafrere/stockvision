import React from "react";
import { DayOfPlanning } from "../sections/planning-section";
import styled from "styled-components";
import { BedDoubleIcon } from "lucide-react";
import { checkIsToday } from "@/lib/date-and-fn";

export default function DayCardGrid({ dayData }: { dayData: DayOfPlanning }) {
    const isToday = checkIsToday(dayData.beginDate);

    return (
        <Container
            $isDayOff={dayData.isDayOff}
            $isToday={isToday}
        >
            <DayText>
                {dayData.beginDate.toLocaleDateString("fr-FR", {
                    weekday: "short",
                })}
                <br />
                <span>
                    {dayData.beginDate.toLocaleDateString("fr-FR", {
                        day: "2-digit",
                    })}
                </span>
                <br />
                {dayData.beginDate.toLocaleDateString("fr-FR", {
                    month: "short",
                })}
            </DayText>

            <TimeData className={dayData.isDayOff ? "rest-text" : ""}>
                {!dayData.isDayOff ? (
                    <>
                        {dayData.beginDate.toLocaleTimeString("fr-FR", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                        <br />
                        -
                        <br />
                        {dayData.endDate.toLocaleTimeString("fr-FR", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </>
                ) : (
                    <>
                        <BedDoubleIcon size={18} color={"#5C403C"} />
                        <br />
                        Repos
                    </>
                )}
            </TimeData>
            {!dayData.isDayOff && dayData.assignment && (
                <Assignment>{dayData.assignment}</Assignment>
            )}
            {isToday && <GoToButton>Détails</GoToButton>}
        </Container>
    );
}

const Container = styled.div<{ $isDayOff: boolean; $isToday: boolean }>`
    background-color: ${({ $isDayOff }) => ($isDayOff ? "#f2f3ff99" : "white")};
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 16px;
    flex: 1;
    border: ${({ $isDayOff }) => ($isDayOff ? "2px dashed" : "1px solid")}
        ${({ $isToday }) => ($isToday ? "#DC2626" : "#DAE2FD")}; //DC2626
    .rest-text {
        color: #5c403cb3;
    }
`;

const DayText = styled.p`
    text-align: center;
    text-transform: capitalize;
    line-height: 1.3;

    font-weight: 600;
    color: #5c403c;
    span {
        font-weight: 400;
    }
`;

const TimeData = styled.p`
    text-align: center;
    line-height: 12px;
    font-size: 14px;
`;

const Assignment = styled.p`
    text-align: center;
    font-size: 12px;
    font-weight: 600;
`;

const GoToButton = styled.div`
    background-color: #dc2626;
    padding: 6px 12px;
    box-sizing: border-box;
    color: white;
    border-radius: 12px;
    font-size: 12px;
`;

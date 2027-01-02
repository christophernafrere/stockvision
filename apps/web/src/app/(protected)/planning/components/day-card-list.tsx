import React from "react";
import { DayOfPlanning } from "../sections/planning-section";
import styled from "styled-components";
import {
    calculateBreakTime,
    checkIsToday,
    getBreakTime,
    getElapsedTime,
} from "@/lib/date-and-fn";
import { DateStatus, getDateStatus } from "../mock-planning";
import {
    ArrowRight,
    BedIcon,
    CheckIcon,
    Coffee,
    MapPinIcon,
} from "lucide-react";

export default function DayCardList({ data }: { data: DayOfPlanning }) {
    return (
        <Container
            $isDayOff={data.isDayOff}
            $isToday={checkIsToday(data.beginDate)}
        >
            <MainContainer>
                <DayContainer $isToday={checkIsToday(data.beginDate)}>
                    <p>
                        {data.beginDate.toLocaleDateString("fr-FR", {
                            weekday: "short",
                        })}
                        <br />
                        <span>
                            {data.beginDate.toLocaleDateString("fr-FR", {
                                day: "2-digit",
                            })}
                        </span>
                    </p>
                </DayContainer>
                <DataContainer>
                    <h2>
                        {checkIsToday(data.beginDate) && (
                            <>
                                <TodayTag>Aujourdhui •</TodayTag>
                                <br />
                            </>
                        )}
                        {data.isDayOff == false ? (
                            <>
                                {data.beginDate.toLocaleTimeString("fr-FR", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}{" "}
                                -{" "}
                                {data.endDate.toLocaleTimeString("fr-FR", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </>
                        ) : (
                            <>
                                {data.beginDate.getDay() === 0 ? (
                                    <> Dimanche (non travailler) </>
                                ) : (
                                    <> Repos Hebdomadaire </>
                                )}
                            </>
                        )}
                    </h2>
                    {getDateStatus(data.beginDate) === "future" && (
                        <p>{data.position}</p>
                    )}
                </DataContainer>

                <DayStatusTag
                    $dateStatus={getDateStatus(data.beginDate)}
                    $isDayOff={checkIsToday(data.beginDate)}
                >
                    {
                        {
                            past: (
                                <>
                                    Effectué
                                    <CheckIcon size={16} />
                                </>
                            ),

                            current: <>En cours</>,
                            future: (
                                <>
                                    {data.isDayOff ? (
                                        <>
                                            <BedIcon size={16} />
                                            Repos
                                        </>
                                    ) : (
                                        getElapsedTime(
                                            data.beginDate,
                                            data.endDate,
                                        )
                                    )}
                                </>
                            ),
                        }[getDateStatus(data.beginDate)]
                    }
                </DayStatusTag>
            </MainContainer>
            {!data.isDayOff && getDateStatus(data.beginDate) === "current" && (
                <>
                    <DayDetails>
                        <DetailsText>
                            <MapPinIcon size={20} color={"#B70011"} />{" "}
                            Affectation : <span>{data.assignment}</span>
                        </DetailsText>
                        <DetailsText>
                            <Coffee size={20} color={"#B70011"} /> pause prévue
                            :{" "}
                            <span>
                                {getBreakTime(
                                    data.beginDate,
                                    data.endDate,
                                ).toLocaleTimeString("fr-FR", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}{" "}
                                (
                                {calculateBreakTime(
                                    data.beginDate,
                                    data.endDate,
                                )}{" "}
                                min)
                            </span>
                        </DetailsText>

                        <SeparatorHorizontal />

                        <UserSamePause>
                            <UsersSphereContainer>
                                <UserSphere>CN</UserSphere>
                                <UserSphere>AG</UserSphere>
                                <UserSphere>AP</UserSphere>
                            </UsersSphereContainer>
                            3 collègues en pause en même temps
                        </UserSamePause>
                    </DayDetails>
                    <ButtonDetailPage>
                        Détail de la journée <ArrowRight size={20} color="#fff" />
                    </ButtonDetailPage>
                </>
            )}
        </Container>
    );
}

const Container = styled.div<{ $isDayOff: boolean; $isToday: boolean }>`
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    background-color: ${({ $isDayOff }) => ($isDayOff ? "#f2f3ff99" : "white")};
    padding: var(--space-md);
    border: ${({ $isDayOff, $isToday }) =>
        $isDayOff
            ? `2px dashed ${$isToday ? "#DC2626" : "#dae2fd"}`
            : `1px solid ${$isToday ? "#DC2626" : "#E6BDB8"}`};
    border-radius: 16px;
`;

const MainContainer = styled.div`
    display: flex;
    align-items: center;
    gap: var(--space-md);
`;

const DayContainer = styled.div<{ $isToday: boolean }>`
    background-color: ${({ $isToday }) => ($isToday ? "#DC2626" : "#eaedff")};
    color: ${({ $isToday }) => ($isToday ? "#fff" : "#5c403c")};
    padding: var(--space-sm);
    text-align: center;
    border-radius: 8px;
    font-weight: 800;
    font-size: var(--text-h3);

    span {
        font-weight: 600;
    }
`;

const DataContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    flex: 2;

    h2 {
        font-size: var(--text-h3);
        margin: 0;
    }

    p {
        font-size: var(--text-body);
    }
`;

const TodayTag = styled.span`
    color: #b70011;
    font-size: var(--text-body);
`;

const DayStatusTag = styled.p<{ $dateStatus: DateStatus; $isDayOff: boolean }>`
    background-color: ${({ $dateStatus, $isDayOff }) =>
        ({
            past: "#89F5E7",
            current: "#fff",
            future: $isDayOff ? "#DAE2FD" : "#EAEDFF",
        })[$dateStatus]};

    ${({ $dateStatus }) =>
        ({
            past: "color: #006A61;",
            current: `
                border: 1px solid #FFB4AB;
                color: #B70011;
            `,
            future: "color: #5C403C;",
        })[$dateStatus]}
    display:flex;
    align-items: center;
    gap: var(--space-xs);
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 24px;
`;

const DayDetails = styled.div`
    background-color: #fff;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    border: 1px solid #dae2fdde;
    border-radius: 12px;
    padding: var(--space-md);
`;

const DetailsText = styled.p`
    color: #5c403c;
    display: flex;
    font-weight: 600;
    align-items: center;
    gap: var(--space-xs);
    span {
        color: black;
        margin-left: auto;
        font-weight: 800;
    }
`;

const ButtonDetailPage = styled.button`
    width: 100%;
    display: flex;
    gap: var(--space-sm);
    align-items: center;
    justify-content: center;
    background-color: #dc2626;
    border-radius: 40px;
    border: none;
    color: white;
    font-weight: 600;
    font-size: var(--text-body);
    padding: var(--space-sm);
`;

const SeparatorHorizontal = styled.div`
    width: 100%;
    height: 1px;
    background-color: #dae2fdde;
`;

const UserSamePause = styled.div`
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    width: 100%;
`;
const UsersSphereContainer = styled.div`
    display: flex;
`;

const UserSphere = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 100%;
    border: 3px solid white;
    width: 40px;
    height: 40px;
    background-color: red;
    color: color-mix(in srgb, var(#ff0000), black 35%);
    font-weight: 600;

    &:not(:first-child) {
        margin-left: -15px;
    }
`;

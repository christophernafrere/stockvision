import { ClockIcon, TrendingUpIcon } from "lucide-react";
import styled from "styled-components";

export default function ModulationSection({
    selectedDate,
    selectedPeriodicity,
}: {
    selectedDate: Date;
    selectedPeriodicity: "monthly" | "weekly" | "leave";
}) {
    return (
        <ModulationTimeSection>
            <TopModulation>
                <IconTimeConainer>
                    <ClockIcon color={"#B70011"} size={18} />
                </IconTimeConainer>
                <div>
                    <h3>Modulation du temps</h3>
                    <h2>
                        Sympthèse
                        {
                            {
                                weekly: " hebdo",
                                monthly: " mensuel",
                                leave: " des congés",
                            }[selectedPeriodicity]
                        }
                    </h2>
                </div>
            </TopModulation>
            <SectionSeparator />
            <DataModulationPart>
                <DataModulationCard>
                    <h3>Prévue cette semaine</h3>
                    <p>
                        4h30<span className="data-indicator"> / 35h</span>
                    </p>
                </DataModulationCard>
                <DataModulationCard>
                    <h3>Solde cumulé modulé</h3>
                    <p className="data-indicator cumul-hour">
                        +3h45 <TrendingUpIcon size={12} color={"#006A61"} />
                    </p>
                </DataModulationCard>
            </DataModulationPart>
            <SubDataPart>
                <div className="worked-days">
                    <div className="point" />
                    <p> 5 jour travailés </p>
                </div>
                <div className="seperator-point" />
                <div className="leave-days">
                    <div className="point" />
                    <p> 2 jour de repos </p>
                </div>
            </SubDataPart>
        </ModulationTimeSection>
    );
}

const ModulationTimeSection = styled.section`
    display: flex;
    flex-direction: column;
    padding: var(--space-lg);
    background-color: white;
    border: 2px solid #e6bdb84d;
    border-radius: 16px;
    gap: var(--space-lg);
`;

const TopModulation = styled.div`
    display: flex;
    align-items: center;
    gap: var(--space-sm);
`;

const IconTimeConainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: max-content;
    height: max-content;
    padding: 8px;
    border-radius: 8px;
    background-color: #ffdad6;

    h2 {
        color: #5c403c;
    }
`;

const SectionSeparator = styled.div`
    width: 100%;
    height: 1px;
    background-color: #eaedff;
`;

const DataModulationPart = styled.div`
    display: flex;
    gap: var(--space-sm);
`;
const DataModulationCard = styled.div`
    background-color: #faf8ff;
    border: 1px solid #d8e1fd80;
    border-radius: 16px;
    padding: var(--space-md);
    h3 {
        color: #5c403c;
        font-size: var(--text-body);
    }
    p {
        font-size: var(--text-h1);
        font-weight: 800;
        .data-indicator {
            font-size: var(--text-caption);
        }
        &.cumul-hour {
            color: #006a61;
        }
    }
`;

const SubDataPart = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: var(--space-xs);
    .point {
        width: 11px;
        height: 11px;
        border-radius: 100%;
    }
    .worked-days {
        display: flex;
        gap: var(--space-xs);
        align-items: center;
        .point {
            background-color: #dc2626;
        }
    }
    .leave-days {
        display: flex;
        gap: var(--space-xs);
        align-items: center;
        .point {
            background-color: #d2d9f4;
        }
    }

    div.seperator-point {
        width: 4px;
        height: 4px;
        border-radius: 100%;
        background-color: #e6bdb8;
    }
`;

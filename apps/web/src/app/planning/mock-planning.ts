export type DayOfPlanning = {
    beginDate: Date;
    endDate: Date;
    position: string | null;
    assignment: "Roller" | "Deliveroo" | "KS" | "LSA" | "LSA CB" | "LSA Espèce" | "Tri" | null;
    isDayOff: boolean;
};

export const mockPlanning: DayOfPlanning[] = [
    {
        beginDate: new Date("2026-12-01T08:00:00"),
        endDate: new Date("2026-12-01T15:00:00"),
        position: "Caisses en ligne",
        assignment: "Roller",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-02T12:00:00"),
        endDate: new Date("2026-12-02T19:00:00"),
        position: "Roller",
        assignment: "Deliveroo",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-03T00:00:00"),
        endDate: new Date("2026-12-03T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-04T09:00:00"),
        endDate: new Date("2026-12-04T16:00:00"),
        position: "Caisse principale",
        assignment: "KS",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-05T14:00:00"),
        endDate: new Date("2026-12-05T21:00:00"),
        position: "Caisses en ligne",
        assignment: "LSA",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-06T00:00:00"),
        endDate: new Date("2026-12-06T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-07T08:00:00"),
        endDate: new Date("2026-12-07T15:00:00"),
        position: "Roller",
        assignment: "LSA Espèce",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-08T10:00:00"),
        endDate: new Date("2026-12-08T17:00:00"),
        position: "Caisse principale",
        assignment: "Tri",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-09T00:00:00"),
        endDate: new Date("2026-12-09T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-10T13:00:00"),
        endDate: new Date("2026-12-10T20:00:00"),
        position: "Caisses en ligne",
        assignment: "Roller",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-11T08:30:00"),
        endDate: new Date("2026-12-11T15:30:00"),
        position: "Roller",
        assignment: "Deliveroo",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-12T14:00:00"),
        endDate: new Date("2026-12-12T21:00:00"),
        position: "Caisse principale",
        assignment: "KS",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-13T00:00:00"),
        endDate: new Date("2026-12-13T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-14T09:00:00"),
        endDate: new Date("2026-12-14T16:00:00"),
        position: "Caisses en ligne",
        assignment: "LSA",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-15T12:00:00"),
        endDate: new Date("2026-12-15T19:00:00"),
        position: "Roller",
        assignment: "LSA CB",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-16T00:00:00"),
        endDate: new Date("2026-12-16T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-17T08:00:00"),
        endDate: new Date("2026-12-17T15:00:00"),
        position: "Caisse principale",
        assignment: "Tri",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-18T14:00:00"),
        endDate: new Date("2026-12-18T21:00:00"),
        position: "Caisses en ligne",
        assignment: "Roller",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-19T10:00:00"),
        endDate: new Date("2026-12-19T17:00:00"),
        position: "Roller",
        assignment: "Deliveroo",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-20T00:00:00"),
        endDate: new Date("2026-12-20T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-21T08:00:00"),
        endDate: new Date("2026-12-21T15:00:00"),
        position: "Caisses en ligne",
        assignment: "KS",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-22T12:00:00"),
        endDate: new Date("2026-12-22T19:00:00"),
        position: "Roller",
        assignment: "LSA",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-23T09:00:00"),
        endDate: new Date("2026-12-23T16:00:00"),
        position: "Caisse principale",
        assignment: "LSA Espèce",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-24T08:00:00"),
        endDate: new Date("2026-12-24T14:00:00"),
        position: "Caisses en ligne",
        assignment: "Tri",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-25T00:00:00"),
        endDate: new Date("2026-12-25T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-26T14:00:00"),
        endDate: new Date("2026-12-26T21:00:00"),
        position: "Roller",
        assignment: "Roller",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-27T00:00:00"),
        endDate: new Date("2026-12-27T00:00:00"),
        position: null,
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-28T08:00:00"),
        endDate: new Date("2026-12-28T15:00:00"),
        position: "Caisse principale",
        assignment: "Deliveroo",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-29T12:00:00"),
        endDate: new Date("2026-12-29T19:00:00"),
        position: "Caisses en ligne",
        assignment: "KS",
        isDayOff: false,
    },
    {
        beginDate: new Date("2026-12-30T09:00:00"),
        endDate: new Date("2026-12-30T16:00:00"),
        position: "Roller",
        assignment: null,
        isDayOff: true,
    },
    {
        beginDate: new Date("2026-12-31T08:00:00"),
        endDate: new Date("2026-12-31T14:00:00"),
        position: "Caisse principale",
        assignment: "LSA CB",
        isDayOff: false,
    },
    { beginDate: new Date("2027-01-01T08:00:00"), endDate: new Date("2027-01-01T15:00:00"), position: "Caisse principale", assignment: "KS", isDayOff: false },
    { beginDate: new Date("2027-01-02T09:00:00"), endDate: new Date("2027-01-02T16:00:00"), position: "Roller", assignment: "Roller", isDayOff: false },
    { beginDate: new Date("2027-01-03T00:00:00"), endDate: new Date("2027-01-03T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-04T12:00:00"), endDate: new Date("2027-01-04T19:00:00"), position: "Caisses en ligne", assignment: "Deliveroo", isDayOff: false },
    { beginDate: new Date("2027-01-05T12:00:00"), endDate: new Date("2027-01-05T19:00:00"), position: "Caisse principale", assignment: "Deliveroo", isDayOff: false },
    { beginDate: new Date("2027-01-06T00:00:00"), endDate: new Date("2027-01-06T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-07T08:30:00"), endDate: new Date("2027-01-07T15:30:00"), position: "Roller", assignment: "LSA", isDayOff: false },
    { beginDate: new Date("2027-01-08T14:00:00"), endDate: new Date("2027-01-08T21:00:00"), position: "Caisses en ligne", assignment: "LSA", isDayOff: false },
    { beginDate: new Date("2027-01-09T00:00:00"), endDate: new Date("2027-01-09T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-10T08:30:00"), endDate: new Date("2027-01-10T15:30:00"), position: "Roller", assignment: "KS", isDayOff: false },
    { beginDate: new Date("2027-01-11T13:00:00"), endDate: new Date("2027-01-11T20:00:00"), position: "Caisses en ligne", assignment: "LSA CB", isDayOff: false },
    { beginDate: new Date("2027-01-12T09:00:00"), endDate: new Date("2027-01-12T16:00:00"), position: "Caisse principale", assignment: "LSA Espèce", isDayOff: false },
    { beginDate: new Date("2027-01-13T00:00:00"), endDate: new Date("2027-01-13T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-14T10:00:00"), endDate: new Date("2027-01-14T17:00:00"), position: "Roller", assignment: "Tri", isDayOff: false },
    { beginDate: new Date("2027-01-15T13:00:00"), endDate: new Date("2027-01-15T20:00:00"), position: "Caisses en ligne", assignment: "Tri", isDayOff: false },
    { beginDate: new Date("2027-01-16T00:00:00"), endDate: new Date("2027-01-16T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-17T00:00:00"), endDate: new Date("2027-01-17T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-18T08:00:00"), endDate: new Date("2027-01-18T15:00:00"), position: "Caisse principale", assignment: "Roller", isDayOff: false },
    { beginDate: new Date("2027-01-19T12:00:00"), endDate: new Date("2027-01-19T19:00:00"), position: "Roller", assignment: "Deliveroo", isDayOff: false },
    { beginDate: new Date("2027-01-20T00:00:00"), endDate: new Date("2027-01-20T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-21T09:00:00"), endDate: new Date("2027-01-21T16:00:00"), position: "Caisses en ligne", assignment: "KS", isDayOff: false },
    { beginDate: new Date("2027-01-22T14:00:00"), endDate: new Date("2027-01-22T21:00:00"), position: "Caisse principale", assignment: "LSA", isDayOff: false },
    { beginDate: new Date("2027-01-23T00:00:00"), endDate: new Date("2027-01-23T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-24T08:30:00"), endDate: new Date("2027-01-24T15:30:00"), position: "Roller", assignment: "LSA CB", isDayOff: false },
    { beginDate: new Date("2027-01-25T00:00:00"), endDate: new Date("2027-01-25T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-26T12:00:00"), endDate: new Date("2027-01-26T19:00:00"), position: "Caisses en ligne", assignment: "Tri", isDayOff: false },
    { beginDate: new Date("2027-01-27T09:00:00"), endDate: new Date("2027-01-27T16:00:00"), position: "Caisse principale", assignment: "Roller", isDayOff: false },
    { beginDate: new Date("2027-01-28T00:00:00"), endDate: new Date("2027-01-28T00:00:00"), position: null, assignment: null, isDayOff: true },
    { beginDate: new Date("2027-01-29T13:00:00"), endDate: new Date("2027-01-29T20:00:00"), position: "Roller", assignment: "Deliveroo", isDayOff: false },
    { beginDate: new Date("2027-01-30T10:00:00"), endDate: new Date("2027-01-30T17:00:00"), position: "Caisses en ligne", assignment: "KS", isDayOff: false },
    { beginDate: new Date("2027-01-31T00:00:00"), endDate: new Date("2027-01-31T00:00:00"), position: null, assignment: null, isDayOff: true },
];

export type DateStatus = "past" | "current" | "future";

export function getDateStatus(date: Date): DateStatus {
    const today = new Date();

    const target = new Date(date);
    target.setHours(0, 0, 0, 0);

    today.setHours(0, 0, 0, 0);

    if (target < today) return "past";
    if (target > today) return "future";

    return "current";
}

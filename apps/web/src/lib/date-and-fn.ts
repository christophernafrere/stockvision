export const DayList = [
    {
        full: "Dimanche",
        abbreged: "Di",
    },
    {
        full: "Lundi",
        abbreged: "Lu",
    },
    {
        full: "Mardi",
        abbreged: "Ma",
    },
    {
        full: "Mercredi",
        abbreged: "Me",
    },
    {
        full: "Jeudi",
        abbreged: "Je",
    },
    {
        full: "Vendredi",
        abbreged: "Ve",
    },
    {
        full: "Samedi",
        abbreged: "Sa",
    },
];

export function getTimeDifference(target: Date) {
    const now = new Date();
    const difference = target.getTime() - now.getTime();

    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

    return {
        hours,
        minutes,
        milliseconds: difference,
    };
}

export function formatHour(date: Date) {
    return date.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
}

export function getWeeks(year: number, month: number): Date[][] {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const start = new Date(year, month, 1);
    start.setDate(start.getDate() - firstDay.getDay());

    const end = new Date(year, month, lastDay.getDate());
    end.setDate(end.getDate() + (6 - lastDay.getDay()));

    const weeks: Date[][] = [];
    const current = new Date(start);

    while (current <= end) {
        const week: Date[] = [];

        for (let i = 0; i < 7; i++) {
            week.push(new Date(current));
            current.setDate(current.getDate() + 1);
        }

        weeks.push(week);
    }

    return weeks;
}

export function getWeekPlanning<T extends { beginDate: Date }>(
    date: Date,
    planning: T[],
): T[] {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - start.getDay());

    const end = new Date(start);
    end.setDate(start.getDate() + 7);

    return planning.filter(
        (day) => day.beginDate >= start && day.beginDate < end,
    );
}

export function formatMonth(date: Date): string {
    return date.toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
    });
}

export function getElapsedTime(start: Date, end: Date): string {
    const elapsed = end.getTime() - start.getTime();
    const hours = Math.floor(elapsed / 3600000);
    const minutes = Math.floor((elapsed % 3600000) / 60000);

    return `${hours}h${minutes.toString().padStart(2, "0")}`;
}

export function checkIsToday(day: Date): boolean {
    const today = new Date();

    return (
        day.getDate() === today.getDate() &&
        day.getMonth() === today.getMonth() &&
        day.getFullYear() === today.getFullYear()
    );
}

export function getBreakTime(start: Date, end: Date) {
    return new Date((start.getTime() + end.getTime()) / 2);
}

export function calculateBreakTime(start: Date, end: Date): number {
    const workMinutes = (end.getTime() - start.getTime()) / 60_000;
    const hours = workMinutes / 60;

    if (hours > 7) return 30;
    if (hours >= 7) return 20;

    return Math.floor(hours) * 3;
}

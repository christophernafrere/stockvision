import Colors from "@/lib/color";
import styled from "styled-components";

export const Button = styled.button<{ $cta?: boolean }>`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 40px;
    padding: var(--space-sm) var(--space-md);
    gap: var(--space-xs);
    border-radius: 16px;
    background-color: ${({ $cta }) => ($cta ? Colors.surface.accent.primary : Colors.surface.greyDisabled)};
    color: ${({ $cta }) => ($cta ? "white" : Colors.text.red)};
    font-weight: 700;
    font-size: var(--text-body);
    border: 2px solid ${Colors.border.main.primary};
    cursor: pointer;
`;

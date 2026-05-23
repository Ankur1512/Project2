import { Text, TextProps } from "react-native";
import { FONTS } from "@/constants/fonts";

interface AppTextProps extends TextProps {
    variant?: "heading" | "subHeading" | "body" | "medium";
}

export default function AppText({
    variant = "body",
    style,
    ...props
}: AppTextProps) {
    const fontMap = {
        heading: FONTS.heading,
        subHeading: FONTS.subHeading,
        body: FONTS.body,
        medium: FONTS.medium,
    };

    return (
        <Text
            {...props}
            style={[
                {
                    fontFamily: fontMap[variant],
                },
                style,
            ]}
        />
    );
}
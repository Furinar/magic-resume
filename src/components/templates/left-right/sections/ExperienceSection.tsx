import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Experience, GlobalSettings } from "@/types/resume";
import SectionTitle from "./SectionTitle";
import SectionWrapper from "../../shared/SectionWrapper";
import { normalizeRichTextContent } from "@/lib/richText";
import { cn, formatDateString } from "@/lib/utils";
import { useLocale } from "@/i18n/compat/client";
import SectionLogo from "../../shared/SectionLogo";
import header from "../entryHeader.module.css";

interface ExperienceSectionProps {
    experiences?: Experience[];
    globalSettings?: GlobalSettings;
    showTitle?: boolean;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences, globalSettings, showTitle = true }) => {
    const locale = useLocale();
    const visibleExperiences = experiences?.filter((exp) => exp.visible);
    const centerSubtitle = globalSettings?.centerSubtitle;
    const flexLayout = globalSettings?.flexibleHeaderLayout;

    return (
        <SectionWrapper sectionId="experience" style={{ marginTop: `${globalSettings?.sectionSpacing || 24}px` }}>
            <SectionTitle type="experience" globalSettings={globalSettings} showTitle={showTitle} />
            <AnimatePresence mode="popLayout">
                {visibleExperiences?.map((exp) => {
                    const asStack = exp.subtitleAsTechStack && Boolean(exp.position?.trim());
                    const inlineSubtitle = centerSubtitle || asStack;
                    return (
                        <motion.div key={exp.id} className={header.entry} layout="position" style={{ marginTop: `${globalSettings?.paragraphSpacing}px` }}>
                            <motion.div
                                className={cn("flex items-center gap-2", asStack && header.techStack)}
                                style={{ fontSize: globalSettings?.subheaderSize || 16 }}
                            >
                                <SectionLogo src={exp.logo} config={exp.logoConfig} size={globalSettings?.subheaderSize || 16} />
                                <div className={cn(header.title, "font-bold", !flexLayout && "flex-[1.5]")}>
                                    {exp.company}
                                </div>
                                {inlineSubtitle && (
                                    <motion.div className={cn(header.subtitle, "text-subtitleFont", flexLayout ? "ml-[16px]" : "flex-1")}>
                                        {exp.position}
                                    </motion.div>
                                )}
                                <div className={cn(header.date, "text-subtitleFont shrink-0", flexLayout ? "ml-auto" : "flex-1 text-right")}>
                                    {formatDateString(exp.date?.trim(), locale, globalSettings?.dateFormat)}
                                </div>
                            </motion.div>
                            {exp.position && !inlineSubtitle && (
                                <motion.div className="text-subtitleFont" style={{ fontSize: `${globalSettings?.subheaderSize || 16}px` }}>{exp.position}</motion.div>
                            )}
                            {exp.details && (
                                <motion.div className="mt-1 text-baseFont" dangerouslySetInnerHTML={{ __html: normalizeRichTextContent(exp.details) }}
                                    style={{ fontSize: `${globalSettings?.baseFontSize || 14}px`, lineHeight: globalSettings?.lineHeight || 1.6 }}
                                />
                            )}
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </SectionWrapper>
    );
};

export default React.memo(ExperienceSection);

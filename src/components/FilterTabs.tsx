import { Pressable, StyleSheet, Text, View } from "react-native";
import { BlogTopic } from "../types/blog";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants/theme";

const TOPICS: BlogTopic[] = ["All Articles", "Openings", "Guides"];

interface FilterTabsProps {
  selectedTopic: BlogTopic;
  onSelectTopic: (topic: BlogTopic) => void;
}

export function FilterTabs({ selectedTopic, onSelectTopic }: FilterTabsProps) {
  return (
    <View style={styles.tabs}>
      {TOPICS.map((topic) => {
        const isActive = selectedTopic === topic;

        return (
          <Pressable
            key={topic}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => onSelectTopic(topic)}>
            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
              {topic}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",

    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,

    paddingHorizontal: SPACING.md,
    height: 29,

    marginBottom: SPACING.lg,
  },

  tab: {
    marginRight: SPACING.lg,
    paddingBottom: 7,
  },

  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.lettucePrimary,
  },

  tabText: {
    fontSize: TYPOGRAPHY.tab.fontSize,
    fontWeight: "400",

    lineHeight: TYPOGRAPHY.tab.lineHeight,
    letterSpacing: TYPOGRAPHY.tab.letterSpacing,

    color: COLORS.greenMedium,
  },

  activeTabText: {
    fontWeight: "600",
    color: COLORS.lettucePrimary,
  },
});

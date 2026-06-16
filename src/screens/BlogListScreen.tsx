import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { BlogCard } from "../components/BlogCard";
import { FilterTabs } from "../components/FilterTabs";
import { useBlogs } from "../hooks/useBlogs";
import { BlogTopic } from "../types/blog";
import { RootStackParamList } from "../navigation/AppNavigator";
import { COLORS, SPACING } from "../constants/theme";

type Props = NativeStackScreenProps<RootStackParamList, "BlogList">;

export default function BlogListScreen({ navigation }: Props) {
  const { blogs, isLoading, error } = useBlogs();
  const [selectedTopic, setSelectedTopic] = useState<BlogTopic>("All Articles");

  const filteredBlogs = useMemo(() => {
    if (selectedTopic === "All Articles") return blogs;

    return blogs.filter((blog) => blog.topics.includes(selectedTopic));
  }, [blogs, selectedTopic]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Loading blogs...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Newsfeed</Text>

      <FilterTabs
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />

      <FlatList
        data={filteredBlogs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <BlogCard
            blog={item}
            onPress={() => navigation.navigate("BlogDetail", { blog: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 39.2,
    color: COLORS.charcoal,
    marginLeft: SPACING.md,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
});

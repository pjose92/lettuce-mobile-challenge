import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Blog } from "../types/blog";
import { formatBlogDate, isNewBlog } from "../utils/dateHelpers";
import { NewBadge } from "./NewBadge";
import {COLORS, SPACING, CARD_IMAGE, TYPOGRAPHY} from '../constants/theme';

interface BlogCardProps {
  blog: Blog;
  onPress?: () => void;
}

export function BlogCard({ blog, onPress }: BlogCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        {!!blog.image && (
          <Image
            source={{ uri: blog.image }}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        {isNewBlog(blog.date) && <NewBadge />}
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={3}>
          {blog.title}
        </Text>

        <Text style={styles.date}>{formatBlogDate(blog.date)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginBottom: SPACING.lg,
  },

  imageContainer: {
    width: CARD_IMAGE.width,
    height: CARD_IMAGE.height,
    position: "relative",
  },

  image: {
    width: CARD_IMAGE.width,
    height: CARD_IMAGE.height,
    borderRadius: CARD_IMAGE.borderRadius,
    backgroundColor: COLORS.white,
  },

  content: {
    flex: 1,
    marginLeft: SPACING.md,
    paddingTop: 0,
  },

  title: {
    fontSize: TYPOGRAPHY.title.fontSize,
    lineHeight: TYPOGRAPHY.title.lineHeight,
    fontWeight: "700",
    color: COLORS.charcoal,
    marginBottom: 14,
  },

  date: {
    fontSize: TYPOGRAPHY.date.fontSize,
    lineHeight: TYPOGRAPHY.date.lineHeight,
    fontWeight: "400",
    letterSpacing: TYPOGRAPHY.date.letterSpacing,
    color: COLORS.charcoalLight,
  },
});

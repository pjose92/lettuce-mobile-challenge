import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import RenderHTML from "react-native-render-html";

import { RootStackParamList } from "../navigation/AppNavigator";
import { formatBlogDate } from "../utils/dateHelpers";
import {COLORS, SPACING, CARD_IMAGE, TYPOGRAPHY} from '../constants/theme';


type Props = NativeStackScreenProps<RootStackParamList, "BlogDetail">;

export default function BlogDetailScreen({ route, navigation }: Props) {
  const { blog } = route.params;
  const { width } = useWindowDimensions();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View>
          {!!blog.image && (
            <Image
              source={{ uri: blog.image }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          )}

          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>←</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{blog.title}</Text>
          <Text style={styles.date}>{formatBlogDate(blog.date)}</Text>

          {!!blog.tagline && <Text style={styles.tagline}>{blog.tagline}</Text>}

          <RenderHTML
            contentWidth={width - 40}
            source={{ html: blog.content }}
            baseStyle={styles.htmlBody}
            tagsStyles={{
              p: styles.paragraph,
              span: styles.paragraph,
              a: styles.link,
              strong: styles.strong,
              b: styles.strong,
              h2: styles.heading,
              img: styles.inlineImage,
              li: styles.listItem,
              ul: styles.list,
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  heroImage: {
    width: "100%",
    height: 180,
    backgroundColor: COLORS.gray200,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },
  backText: {
    fontSize: 34,
    lineHeight: 38,
    color: COLORS.charcoal,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: SPACING.lg,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700",
    color: COLORS.charcoal,
    marginBottom: 8,
  },
  date: {
    fontSize: TYPOGRAPHY.date.fontSize,
    lineHeight: SPACING.lg,
    color: COLORS.charcoalLight,
    marginBottom: 28,
  },
  tagline: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600",
    color: COLORS.charcoal,
    marginBottom: 20,
  },
  htmlBody: {
    color: COLORS.charcoal,
    fontSize: 18,
    lineHeight: 26,
  },
  paragraph: {
    color: COLORS.charcoal,
    fontSize: 18,
    lineHeight: 26,
    marginBottom: SPACING.md,
  },
  link: {
    color: "#COLORS.lettucePrimary",
    textDecorationLine: "none",
  },
  strong: {
    fontWeight: "700",
  },
  heading: {
    color: COLORS.charcoal,
    fontSize: SPACING.lg,
    lineHeight: SPACING.xl,
    fontWeight: "700",
    marginTop: SPACING.lg,
    marginBottom: 12,
  },
  inlineImage: {
    borderRadius: CARD_IMAGE.borderRadius,
    marginTop: 12,
    marginBottom: 12,
  },
  list: {
    marginBottom: SPACING.md,
  },
  listItem: {
    color: COLORS.charcoal,
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 8,
  },
});

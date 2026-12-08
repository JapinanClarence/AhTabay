import { colors, radius, space } from "@/constants/theme";
import { tabularNumbers, typography } from "@/constants/typography";
import {
  formatStopTime,
  formatTripDate,
} from "@/features/home/utils/tripCard";
import type { TripCardModel, TripStop } from "@/types/trips";
import { Image } from "expo-image";
import {
  CalendarDays,
  ChevronRight,
  CircleCheck,
  CloudOff,
  ListOrdered,
  MapPin,
  Navigation,
  type LucideIcon,
} from "lucide-react-native";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Button } from "./Button";

export type CurrentTripCardProps = {
  /** Build with getTripCardModel(trip, now). Render nothing when it returns null. */
  model: TripCardModel;
  /** Hides live distance and shows the saved-plan notice. */
  isOffline?: boolean;
  /** Opens trip details. Bound to the header row. */
  onOpenTrip?: () => void;
  /** Opens the Map tab with a route to the stop. */
  onDirections?: (stop: TripStop) => void;
  onViewItinerary?: () => void;
  onMarkVisited?: (stop: TripStop) => void;
  onViewRecap?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Home card for the user's active or upcoming trip.
 * Leads with what to do next (the stop, its time, how far), not the trip name.
 */
export function CurrentTripCard({
  model,
  isOffline = false,
  onOpenTrip,
  onDirections,
  onViewItinerary,
  onMarkVisited,
  onViewRecap,
  testID,
  style,
}: CurrentTripCardProps) {
  const header = getHeader(model);
  const filledDays =
    model.kind === "upcoming"
      ? 0
      : model.kind === "completed"
        ? model.totalDays
        : model.dayIndex + 1;

  return (
    <View testID={testID} style={[styles.card, style]}>
      <Pressable
        onPress={onOpenTrip}
        disabled={!onOpenTrip}
        accessibilityRole="button"
        accessibilityLabel={`${model.tripName}, ${header.status}, ${header.detail}`}
        accessibilityHint="Opens trip details"
        hitSlop={{ top: 8, bottom: 8 }}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
      >
        <View style={styles.headerText}>
          <View style={styles.statusRow}>
            <StatusPill icon={header.icon} dotColor={header.dotColor}>
              {header.status}
            </StatusPill>
            <Text
              numberOfLines={1}
              style={[
                typography.supportingMedium,
                tabularNumbers,
                styles.secondaryText,
                styles.shrink,
              ]}
            >
              {header.detail}
            </Text>
          </View>
          <Text
            numberOfLines={1}
            style={[typography.label, styles.primaryText]}
          >
            {model.tripName}
          </Text>
        </View>
        {onOpenTrip && (
          <ChevronRight
            size={20}
            strokeWidth={1.8}
            color={colors.text.secondary}
          />
        )}
      </Pressable>

      <DayProgress total={model.totalDays} filled={filledDays} />

      {model.kind === "completed" ? (
        <View style={styles.completedBody}>
          <Text style={[typography.cardHeading, styles.primaryText]}>
            Laag well done!
          </Text>
          <Text style={[typography.body, styles.secondaryText]}>
            You visited {model.visitedCount}{" "}
            {model.visitedCount === 1 ? "stop" : "stops"} across{" "}
            {model.totalDays} {model.totalDays === 1 ? "day" : "days"}.
          </Text>
        </View>
      ) : (
        <StopRow model={model} isOffline={isOffline} />
      )}

      {isOffline && model.kind !== "completed" && (
        <View style={styles.offline} accessibilityRole="text">
          <CloudOff size={14} strokeWidth={1.8} color={colors.state.warning} />
          <Text style={[typography.supporting, styles.secondaryText]}>
            Offline sa ta · showing your saved plan
          </Text>
        </View>
      )}

      <Actions
        model={model}
        isOffline={isOffline}
        onDirections={onDirections}
        onViewItinerary={onViewItinerary}
        onMarkVisited={onMarkVisited}
        onViewRecap={onViewRecap}
      />
    </View>
  );
}

/* ---------- pieces ---------- */

function getHeader(model: TripCardModel): {
  status: string;
  detail: string;
  dotColor?: string;
  icon?: LucideIcon;
} {
  switch (model.kind) {
    case "upcoming":
      return {
        status: "Upcoming",
        detail:
          model.startsInDays === 1
            ? "Starts tomorrow"
            : `Starts in ${model.startsInDays} days`,
        dotColor: colors.brand.accent,
      };
    case "completed":
      return {
        status: "Trip complete",
        detail: `${model.totalDays} ${model.totalDays === 1 ? "day" : "days"}`,
        icon: CircleCheck,
      };
    case "atStop":
      return {
        status: "You're here",
        detail: `Day ${model.dayIndex + 1} of ${model.totalDays}`,
        icon: MapPin,
      };
    case "next":
      return {
        status: "On trip",
        detail: `Day ${model.dayIndex + 1} of ${model.totalDays}`,
        dotColor: colors.state.success,
      };
  }
}

function StatusPill({
  children,
  dotColor,
  icon: Icon,
}: {
  children: string;
  dotColor?: string;
  icon?: LucideIcon;
}) {
  return (
    <View style={styles.pill}>
      {Icon ? (
        <Icon size={12} strokeWidth={2.2} color={colors.brand.primary} />
      ) : (
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
      )}
      <Text style={[typography.supportingMedium, styles.pillText]}>
        {children}
      </Text>
    </View>
  );
}

function DayProgress({ total, filled }: { total: number; filled: number }) {
  return (
    <View
      style={styles.progress}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Trip progress"
      accessibilityValue={{ min: 0, max: total, now: filled }}
    >
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={[styles.segment, i < filled && styles.segmentFilled]}
        />
      ))}
    </View>
  );
}

function StopThumb({ stop }: { stop: TripStop }) {
  return (
    <View style={styles.thumb}>
      {stop.image ? (
        <Image
          source={stop.image}
          contentFit="cover"
          transition={150}
          accessible={false}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <MapPin size={22} strokeWidth={1.8} color={colors.brand.primary} />
      )}
    </View>
  );
}

function StopRow({
  model,
  isOffline,
}: {
  model: Exclude<TripCardModel, { kind: "completed" }>;
  isOffline: boolean;
}) {
  const { stop } = model;
  const time = formatStopTime(stop.time);

  let eyebrow: string;
  let meta: string | undefined;

  switch (model.kind) {
    case "upcoming":
      eyebrow = ["First stop", formatTripDate(model.startDate), time]
        .filter(Boolean)
        .join(" · ");
      break;
    case "atStop": {
      eyebrow = "You're at";
      const next = model.upNext;
      meta = next
        ? [`Up next: ${next.name}`, formatStopTime(next.time)]
            .filter(Boolean)
            .join(" · ")
        : "Last stop for today";
      break;
    }
    case "next":
      eyebrow = [model.isTomorrow ? "Tomorrow" : "Next", time]
        .filter(Boolean)
        .join(" · ");
      // Live distance only matters for a stop you're heading to now.
      if (!model.isTomorrow && !isOffline && stop.distanceKm != null) {
        meta = [
          `${stop.distanceKm.toFixed(1)} km`,
          stop.travelMinutes != null
            ? `~${stop.travelMinutes} min ${stop.travelMode === "walk" ? "walk" : "drive"}`
            : undefined,
        ]
          .filter(Boolean)
          .join(" · ");
      }
      if (model.isTomorrow) meta = "All done for today";
      break;
  }

  const showsRoute = model.kind === "next" && !model.isTomorrow && meta;

  return (
    <View style={styles.stopRow}>
      <StopThumb stop={stop} />
      <View style={styles.stopText}>
        <Text
          style={[typography.supportingMedium, tabularNumbers, styles.eyebrow]}
        >
          {eyebrow}
        </Text>
        <Text
          numberOfLines={2}
          style={[typography.cardHeading, styles.primaryText]}
        >
          {stop.name}
        </Text>
        {meta && (
          <View style={styles.metaRow}>
            {showsRoute && (
              <Navigation
                size={12}
                strokeWidth={2}
                color={colors.text.secondary}
              />
            )}
            <Text
              numberOfLines={1}
              style={[
                typography.supporting,
                tabularNumbers,
                styles.secondaryText,
                styles.shrink,
              ]}
            >
              {meta}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

function Actions({
  model,
  isOffline,
  onDirections,
  onViewItinerary,
  onMarkVisited,
  onViewRecap,
}: Pick<
  CurrentTripCardProps,
  | "model"
  | "isOffline"
  | "onDirections"
  | "onViewItinerary"
  | "onMarkVisited"
  | "onViewRecap"
>) {
  const itinerary = (
    <Button
      title="Itinerary"
      variant="secondary"
      size="sm"
      leftIcon={ListOrdered}
      onPress={onViewItinerary}
      style={styles.action}
    />
  );

  switch (model.kind) {
    case "upcoming":
      return (
        <Button
          title="View plan"
          size="sm"
          leftIcon={CalendarDays}
          onPress={onViewItinerary}
          fullWidth
        />
      );
    case "completed":
      return (
        <Button
          title="View trip recap"
          size="sm"
          variant="secondary"
          onPress={onViewRecap}
          fullWidth
        />
      );
    case "atStop":
      return (
        <View style={styles.actions}>
          <Button
            title="Mark visited"
            size="sm"
            leftIcon={CircleCheck}
            onPress={() => onMarkVisited?.(model.stop)}
            accessibilityLabel={`Mark ${model.stop.name} as visited`}
            style={styles.action}
          />
          {itinerary}
        </View>
      );
    case "next":
      if (model.isTomorrow) {
        return (
          <Button
            title={`View day ${model.dayIndex + 2}`}
            size="sm"
            variant="secondary"
            leftIcon={CalendarDays}
            onPress={onViewItinerary}
            fullWidth
          />
        );
      }
      return (
        <View style={styles.actions}>
          <Button
            title="Directions"
            size="sm"
            leftIcon={Navigation}
            onPress={() => onDirections?.(model.stop)}
            accessibilityLabel={`Directions to ${model.stop.name}`}
            accessibilityHint={
              isOffline ? "Live routing needs a connection" : undefined
            }
            style={styles.action}
          />
          {itinerary}
        </View>
      );
  }
}

/* ---------- styles ---------- */

const THUMB = 64;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    padding: space[4],
    gap: space[3],
    shadowColor: colors.text.primary,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  pressed: { opacity: 0.6 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[2],
  },
  headerText: { flex: 1, gap: space[1] },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[2],
  },
  shrink: { flexShrink: 1 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[1] + 2,
    paddingHorizontal: space[2],
    paddingVertical: 2,
    borderRadius: radius.chip,
    backgroundColor: colors.surface.secondary,
  },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
  pillText: { color: colors.brand.primary },
  primaryText: { color: colors.text.primary },
  secondaryText: { color: colors.text.secondary },
  progress: { flexDirection: "row", gap: space[1] },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border.subtle,
  },
  segmentFilled: { backgroundColor: colors.brand.primary },
  stopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[3],
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: radius.input,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface.secondary,
  },
  stopText: { flex: 1, gap: 2 },
  eyebrow: { color: colors.brand.primary },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[1],
  },
  completedBody: { gap: space[1] },
  offline: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[2],
  },
  actions: { flexDirection: "row", gap: space[2] },
  action: { flex: 1, paddingHorizontal: space[3] },
});

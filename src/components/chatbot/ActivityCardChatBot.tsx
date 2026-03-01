import React, { useState } from "react";
import { Box, Button, Chip, Paper, Typography } from "@mui/material";
import {
  AccessTimeRounded,
  AddCircleRounded,
  CheckCircleRounded,
  StarRounded,
} from "@mui/icons-material";
import type { Activity } from "../../types/chatbotTypes";

interface ActivityCardProps {
  activity: Activity;
  index: number;
  onAddActivity: (activity: Activity) => void;
  isSelected?: boolean;
}

const stripHtmlTags = (html?: string | null) => (html ? html.replace(/<[^>]*>/g, "") : "");

const getDescription = (activity: Activity) =>
  stripHtmlTags(activity.shortDescription) ||
  stripHtmlTags(activity.description) ||
  "No description available";

const ActivityCardChatBot: React.FC<ActivityCardProps> = ({
  activity,
  onAddActivity,
  isSelected,
}) => {
  const [expanded, setExpanded] = useState(false);
  const description = getDescription(activity);
  const shortDescription = `${description.split(" ").slice(0, 18).join(" ")}...`;

  return (
    <Paper
      sx={{
        p: 1.8,
        borderRadius: 3.2,
        border: isSelected
          ? "1px solid rgba(15, 110, 174, 0.55)"
          : "1px solid rgba(20, 94, 152, 0.2)",
        background: "linear-gradient(165deg, #ffffff 0%, #f4f9ff 100%)",
        boxShadow: isSelected
          ? "0 10px 22px rgba(15, 110, 174, 0.18)"
          : "0 8px 18px rgba(9, 39, 66, 0.1)",
        minHeight: 320,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {activity.pictures?.[0] && (
        <Box
          sx={{
            position: "relative",
            mb: 1,
            borderRadius: 2.4,
            overflow: "hidden",
          }}
        >
          <img
            src={activity.pictures[0]}
            alt={activity.name}
            style={{
              width: "100%",
              height: "140px",
              objectFit: "cover",
              display: "block",
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(7,28,47,0.05) 35%, rgba(7,28,47,0.58) 100%)",
            }}
          />
          {typeof activity.rating === "number" && (
            <Chip
              size="small"
              icon={<StarRounded sx={{ fontSize: 13 }} />}
              label={activity.rating.toFixed(1)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                height: 22,
                fontSize: "0.66rem",
                fontWeight: 700,
                color: "#fff",
                backgroundColor: "rgba(13, 45, 73, 0.72)",
              }}
            />
          )}
        </Box>
      )}

      <Typography variant="body2" sx={{ fontWeight: 800, color: "#142f4d" }}>
        {activity.name}
      </Typography>

      <Typography variant="caption" sx={{ display: "block", mt: 0.7, color: "#526881", lineHeight: 1.45 }}>
        {expanded ? description : shortDescription}
      </Typography>

      <Button
        size="small"
        onClick={() => setExpanded((prev) => !prev)}
        sx={{ textTransform: "none", p: 0, minWidth: 0, fontSize: "0.74rem", mt: 0.5, alignSelf: "flex-start" }}
      >
        {expanded ? "Show less" : "Read more"}
      </Button>

      <Box sx={{ display: "flex", gap: 0.6, flexWrap: "wrap", mt: 0.8 }}>
        {activity.minimumDuration && (
          <Chip
            size="small"
            icon={<AccessTimeRounded sx={{ fontSize: 13 }} />}
            label={activity.minimumDuration}
            sx={{
              height: 22,
              fontSize: "0.66rem",
              fontWeight: 700,
              border: "1px solid rgba(18, 89, 145, 0.2)",
              backgroundColor: "rgba(18, 89, 145, 0.09)",
            }}
          />
        )}
      </Box>

      <Box sx={{ mt: "auto", pt: 1.2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
          <Typography variant="body2" sx={{ color: "#0f6eae", fontWeight: 900 }}>
            {activity.price?.currencyCode || "USD"} {activity.price?.amount || "N/A"}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 0.7 }}>
          {activity.bookingLink && (
            <Button
              size="small"
              href={activity.bookingLink}
              target="_blank"
              rel="noreferrer"
              sx={{
                textTransform: "none",
                borderRadius: 2.2,
                border: "1px solid rgba(15, 110, 174, 0.45)",
                color: "#1d4f78",
                fontWeight: 700,
                flex: 1,
              }}
            >
              View Details
            </Button>
          )}
          <Button
            variant={isSelected ? "outlined" : "contained"}
            size="small"
            startIcon={isSelected ? <CheckCircleRounded /> : <AddCircleRounded />}
            onClick={() => onAddActivity(activity)}
            disabled={isSelected}
            sx={{
              textTransform: "none",
              borderRadius: 2.2,
              fontWeight: 700,
              borderColor: "rgba(15,110,174,0.6)",
              color: isSelected ? "#0f6eae" : "#fff",
              background: isSelected ? "transparent" : "linear-gradient(135deg, #f07a24 0%, #de5f0a 100%)",
              flex: 1,
            }}
          >
            {isSelected ? "Added" : "Add Activity"}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default ActivityCardChatBot;

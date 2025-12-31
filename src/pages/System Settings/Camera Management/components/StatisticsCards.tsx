/** @format */

import React from 'react';
import { Grid, Card, Typography } from "@mui/material";
import { CameraStatistics } from '../types/camera';
import { STATS_CARDS } from '../constants/camera';

interface StatisticsCardsProps {
    statistics: CameraStatistics;
}

const StatisticsCards: React.FC<StatisticsCardsProps> = ({ statistics }) => {
    return (
        <Grid container spacing={2} sx={{ mb: 3 }}>
            {STATS_CARDS.map((card) => (
                <Grid key={card.key} size={{ xs: 6, sm: 3 }}>
                    <Card sx={{
                        p: 2,
                        textAlign: "center",
                        background: card.gradient,
                        border: `1px solid ${card.borderColor}`,
                        borderRadius: 1
                    }}>
                        <Typography variant="h4" fontWeight={700} color={card.color}>
                            {statistics[card.key as keyof CameraStatistics]}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {card.title}
                        </Typography>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default React.memo(StatisticsCards);
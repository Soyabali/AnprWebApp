// components/ViolationTimeSeries.tsx
import { Card, CardContent, Typography, Box, ToggleButton, ToggleButtonGroup, Chip, Grid } from '@mui/material';
import {  TrendingUp, TrendingDown, BarChart } from '@mui/icons-material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

export const ViolationTimeSeries = () => {
  const [timeFrame, setTimeFrame] = useState('week');
  const [violationType, setViolationType] = useState('all');

  const weeklyData = [
    { day: 'Mon', noHelmet: 125, tripleRiding: 85, redLight: 42, total: 252 },
    { day: 'Tue', noHelmet: 138, tripleRiding: 92, redLight: 48, total: 278 },
    { day: 'Wed', noHelmet: 152, tripleRiding: 105, redLight: 55, total: 312 },
    { day: 'Thu', noHelmet: 145, tripleRiding: 98, redLight: 50, total: 293 },
    { day: 'Fri', noHelmet: 168, tripleRiding: 115, redLight: 62, total: 345 },
    { day: 'Sat', noHelmet: 185, tripleRiding: 125, redLight: 68, total: 378 },
    { day: 'Sun', noHelmet: 142, tripleRiding: 95, redLight: 52, total: 289 },
  ];

  const monthlyData = [
    { week: 'Week 1', noHelmet: 850, tripleRiding: 620, redLight: 320, total: 1790 },
    { week: 'Week 2', noHelmet: 920, tripleRiding: 680, redLight: 380, total: 1980 },
    { week: 'Week 3', noHelmet: 1050, tripleRiding: 750, redLight: 420, total: 2220 },
    { week: 'Week 4', noHelmet: 980, tripleRiding: 720, redLight: 400, total: 2100 },
  ];

  const data = timeFrame === 'week' ? weeklyData : monthlyData;
  const xAxisKey = timeFrame === 'week' ? 'day' : 'week';

  const getChartData = () => {
    if (violationType === 'all') {
      return data.map(item => ({
        [xAxisKey]: item[xAxisKey as keyof typeof item],
        value: item.total
      }));
    }
    return data.map(item => ({
      [xAxisKey]: item[xAxisKey as keyof typeof item],
      value: item[violationType as keyof typeof item]
    }));
  };

  const chartData = getChartData();
  const total = chartData.reduce((sum, item) => sum + item.value, 0);
  const average = total / chartData.length;
  const lastValue = chartData[chartData.length - 1].value;
  const firstValue = chartData[0].value;
  const changePercentage = ((lastValue - firstValue) / firstValue) * 100;

  const getViolationLabel = () => {
    switch (violationType) {
      case 'noHelmet': return 'No Helmet';
      case 'tripleRiding': return 'Triple Riding';
      case 'redLight': return 'Red Light';
      default: return 'Total Violations';
    }
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BarChart color="primary" />
            <Typography variant="h6">Violation Trends</Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <ToggleButtonGroup
              value={violationType}
              exclusive
              onChange={(_e, newValue) => newValue && setViolationType(newValue)}
              size="small"
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="noHelmet">No Helmet</ToggleButton>
              <ToggleButton value="tripleRiding">Triple Riding</ToggleButton>
              <ToggleButton value="redLight">Red Light</ToggleButton>
            </ToggleButtonGroup>

            <ToggleButtonGroup
              value={timeFrame}
              exclusive
              onChange={(_e, newValue) => newValue && setTimeFrame(newValue)}
              size="small"
            >
              <ToggleButton value="week">Week</ToggleButton>
              <ToggleButton value="month">Month</ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        <Box sx={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey={xAxisKey} 
                stroke="#666"
                tick={{ fill: '#666' }}
              />
              <YAxis 
                stroke="#666"
                tick={{ fill: '#666' }}
              />
              <Tooltip 
                formatter={(value) => [value, getViolationLabel()]}
                labelFormatter={(label) => `${timeFrame === 'week' ? 'Day' : 'Week'}: ${label}`}
                contentStyle={{ 
                  borderRadius: 8,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                name={getViolationLabel()}
                stroke="#f44336" 
                fill="#f44336" 
                fillOpacity={0.1}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            <Grid size={{xs:12, md:3}}>
              <Box sx={{ 
                p: 2, 
                bgcolor: 'error.light', 
                borderRadius: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" color="error.contrastText">
                  Total {timeFrame === 'week' ? 'Week' : 'Month'}
                </Typography>
                <Typography variant="h4" color="error.contrastText">
                  {total.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="error.contrastText">
                  {getViolationLabel()}
                </Typography>
              </Box>
            </Grid>

            <Grid size={{xs:12, md:3}}>
              <Box sx={{ 
                p: 2, 
                bgcolor: 'info.light', 
                borderRadius: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" color="info.contrastText">
                  Average/{timeFrame === 'week' ? 'Day' : 'Week'}
                </Typography>
                <Typography variant="h4" color="info.contrastText">
                  {Math.round(average).toLocaleString()}
                </Typography>
                <Typography variant="caption" color="info.contrastText">
                  Per period
                </Typography>
              </Box>
            </Grid>

            <Grid size={{xs:12, md:3}}>
              <Box sx={{ 
                p: 2, 
                bgcolor: changePercentage >= 0 ? 'warning.light' : 'success.light', 
                borderRadius: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" color={changePercentage >= 0 ? 'warning.contrastText' : 'success.contrastText'}>
                  Trend Change
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                  {changePercentage >= 0 ? (
                    <TrendingUp sx={{ color: changePercentage >= 0 ? 'warning.contrastText' : 'success.contrastText' }} />
                  ) : (
                    <TrendingDown sx={{ color: changePercentage >= 0 ? 'warning.contrastText' : 'success.contrastText' }} />
                  )}
                  <Typography variant="h4" color={changePercentage >= 0 ? 'warning.contrastText' : 'success.contrastText'}>
                    {Math.abs(changePercentage).toFixed(1)}%
                  </Typography>
                </Box>
                <Typography variant="caption" color={changePercentage >= 0 ? 'warning.contrastText' : 'success.contrastText'}>
                  {changePercentage >= 0 ? 'Increase' : 'Decrease'}
                </Typography>
              </Box>
            </Grid>

            <Grid size={{xs:12, md:3}}>
              <Box sx={{ 
                p: 2, 
                bgcolor: 'primary.light', 
                borderRadius: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" color="primary.contrastText">
                  Peak {timeFrame === 'week' ? 'Day' : 'Week'}
                </Typography>
                <Typography variant="h4" color="primary.contrastText">
                  {chartData.reduce((max, item) => item.value > max.value ? item : max).value.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="primary.contrastText">
                  Highest recorded
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="subtitle2" gutterBottom>
            Key Insights
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{xs:12, md:4}}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip label="Alert" size="small" color="error" />
                <Typography variant="caption">
                  {violationType === 'noHelmet' ? 'No helmet violations increasing by 15% weekly' :
                   violationType === 'tripleRiding' ? 'Triple riding peaks on weekends' :
                   violationType === 'redLight' ? 'Red light violations highest at intersections' :
                   'Overall violations trending upward'}
                </Typography>
              </Box>
            </Grid>
            <Grid size={{xs:12, md:4}}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip label="Pattern" size="small" color="info" />
                <Typography variant="caption">
                  {timeFrame === 'week' ? 'Highest violations occur on Saturdays' : 'Week 3 shows peak monthly activity'}
                </Typography>
              </Box>
            </Grid>
            <Grid size={{xs:12, md:4}}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip label="Recommendation" size="small" color="success" />
                <Typography variant="caption">
                  Increase patrols during peak hours at high-violation locations
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};
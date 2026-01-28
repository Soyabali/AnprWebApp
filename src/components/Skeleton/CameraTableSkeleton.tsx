import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
} from "@mui/material";
interface CameraTableSkeletonProps {
  rows?: number;
  header?: number;
}
export default function CameraTableSkeleton({
  rows = 5,
  header = 5,
}: CameraTableSkeletonProps) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            {Array.from({ length: header }).map((_, i) => (
              <TableCell key={i}>
                <Skeleton width="60%" animation="wave" />
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {Array.from({ length: rows }).map((_, row) => (
            <TableRow key={row}>
              {Array.from({ length: header }).map((_, cell) => (
                <TableCell key={cell}>
                  <Skeleton animation="wave" />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}





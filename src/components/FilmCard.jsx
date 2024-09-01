import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useModalStore, usePostStore } from "../store";
import { useEffect } from "react";

export default function FilmCard(props) {
  const { film_id, title, description } = props;
  const { getOnePost } = usePostStore();
  const { openModal } = useModalStore();
  const handleOpen = () => {
    getOnePost(film_id);
    openModal();
  }
  
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card variant="outlined">
        <CardContent>
          <Typography
            gutterBottom
            sx={{
              color: "text.secondary",
              fontSize: "1.5rem",
              fontWeight: 700,
            }}
          >
            {title}
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
            {description}
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small" onClick={handleOpen}>Check Post</Button>
        </CardActions>
      </Card>
    </Box>
  );
}

import Backdrop from "@mui/material/Backdrop";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useModalStore, usePostStore } from "../store";
import { Card, CardContent, CardMedia, IconButton, TextareaAutosize } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Comment from "./Comment";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: 768,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
};

export default function FilmPostModal() {
  const { currentPost, empty } = usePostStore();
  const { isOpen, openModal, closeModal } = useModalStore();
  const handleOpen = () => openModal();
  const handleClose = () => {
    empty();
    closeModal();
  };

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={isOpen}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={isOpen}>
          <Card sx={style}>
            <CardMedia
              component="img"
              height="500"
              image={`/posters/${currentPost?.post_id}.jpg`}
              alt="Paella dish"
            />
            <CardContent sx={{
              mt: 2
            }}>

            <Typography
              id="transition-modal-title"
              variant="h4"
              component="h2"
              sx={{
              }}
            >
              {currentPost?.film.title}
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              {currentPost?.content}
            </Typography>
            <div>
              <IconButton aria-label="like your post">
                <FavoriteIcon />
              </IconButton>
            </div>
            </CardContent>
            <CardContent style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <TextareaAutosize
              minRows={3}
              style={{
                flex: '1 0 0',
                width: '100%'
              }} 
              ></TextareaAutosize>
              <Button>
                Send
              </Button>
            </CardContent>
            <CardContent sx={{
              overflow: "scroll",
              height: '10rem'
            }}>
              <Comment></Comment>
              <Comment></Comment>
              <Comment></Comment>
              <Comment></Comment>
            </CardContent>
          </Card>
        </Fade>
      </Modal>
    </div>
  );
}


import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import api from "../../../api";

const predefinedQuestions = [
  "How do I reset my password?",
  "Where can I find my asset details?",
  "How to report a technical issue?",
  "Request for new asset assignment",
];

const CommentFormWithPendingList = ({ usrCd, postingCd }) => {
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [comment, setComment] = useState("");
  const [pendingQuestions, setPendingQuestions] = useState([]);
  const [successSnackbar, setSuccessSnackbar] = useState(false);
  const [loading, setLoading] = useState(false);

  // Debugging props
  useEffect(() => {
    console.log("Received usrCd:", usrCd);
    console.log("Received postingCd:", postingCd);
  }, [usrCd, postingCd]);

  // Fetch pending questions from backend
  const fetchPendingQuestions = async () => {
  try {
    const queryParams = new URLSearchParams();
    if (usrCd) queryParams.append("usr_cd", usrCd);
    if (postingCd) queryParams.append("posting_cd", postingCd);

    const { data } = await api.get(`/user-questions/pending?${queryParams.toString()}`);
    setPendingQuestions(data);
  } catch (error) {
    console.error("Failed to fetch pending questions", error);
  }
};
  useEffect(() => {
    fetchPendingQuestions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate usrCd is present
    if (!usrCd) {
      alert(
        "User ID is missing. Please make sure you are logged in or the app is properly initialized."
      );
      return;
    }

    if (!selectedQuestion) {
      alert("Please select a question.");
      return;
    }
    if (!comment.trim()) {
      alert("Please enter your comment.");
      return;
    }

    setLoading(true);

    const payload = {
      usr_cd: usrCd,
      // Send postingCd if available, else empty string (backend handles it)
      posting_cd: postingCd || "",
      question: selectedQuestion,
      comment,
    };

    try {
      const res = await api.post("/user-questions", payload);
      if (res.status === 201 || res.status === 200) {
        setSuccessSnackbar(true);
        setSelectedQuestion("");
        setComment("");
        fetchPendingQuestions(); // refresh pending list
      } else {
        alert("Failed to post comment.");
      }
    } catch (error) {
      alert("Error posting comment.");
      console.error(error);
    }
    setLoading(false);
  };







  return (
    <Box display="flex" gap={4} p={2}>
      {/* Comment Form */}
      <Box flex={1} component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" gutterBottom>
          Post a Comment
        </Typography>
        <FormControl component="fieldset" fullWidth margin="normal">
          <FormLabel component="legend">Select a Question</FormLabel>
          <RadioGroup
            value={selectedQuestion}
            onChange={(e) => setSelectedQuestion(e.target.value)}
          >
            {predefinedQuestions.map((q, idx) => (
              <FormControlLabel
                key={idx}
                value={q}
                control={<Radio />}
                label={q}
              />
            ))}
          </RadioGroup>
        </FormControl>
        <TextField
          label="Your Comment"
          multiline
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
        >
          {loading ? "Posting..." : "Post Comment"}
        </Button>
      </Box>

      {/* Pending Questions Table */}
      <Box flex={1}>
        <Typography variant="h6" gutterBottom>
          Pending Questions
        </Typography>
        {pendingQuestions.length === 0 ? (
          <Typography>No pending questions found.</Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>User ID</TableCell>
                  <TableCell>Question</TableCell>
                  <TableCell>Comment</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pendingQuestions.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.usr_cd}</TableCell>
                    <TableCell>{item.question}</TableCell>
                    <TableCell>{item.comment}</TableCell>
                    <TableCell>{item.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>

      {/* Success Snackbar */}
      <Snackbar
        open={successSnackbar}
        autoHideDuration={3000}
        onClose={() => setSuccessSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSuccessSnackbar(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          Comment posted successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CommentFormWithPendingList;

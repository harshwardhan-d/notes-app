import { useState, useEffect } from "react";
import {
  Box,
  Flex,
  Heading,
  Input,
  Button,
  Text,
  VStack,
  HStack,
  useColorMode,
  useColorModeValue,
  IconButton,
} from "@chakra-ui/react";
import { MoonIcon, SunIcon, DeleteIcon } from "@chakra-ui/icons";
import axios from "axios";

function App() {
  const { colorMode, toggleColorMode } = useColorMode();
  const bg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.700");

  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");

  // get all notes from backend
  useEffect(() => {
    axios
      .get("https://notes-app-felu.onrender.com/notes")
      .then((res) => setNotes(res.data))
      .catch((err) => console.log(err));
  }, []);

 function addNote() {
  if (!note) return;

  axios.post("https://notes-app-felu.onrender.com/notes", { content: note })
    .then(() => {
      return axios.get("https://notes-app-felu.onrender.com/notes");
    })
    .then((res) => {
      setNotes(res.data);
      setNote("");
    })
    .catch((err) => console.log(err));
}

  function deleteNote(id) {
  axios.delete(`https://notes-app-felu.onrender.com/notes/${id}`)
    .then(() => {
      return axios.get("https://notes-app-felu.onrender.com/notes");
    })
    .then((res) => setNotes(res.data))
    .catch((err) => console.log(err));
}

  return (
    <Box bg={bg} minH="100vh" py={10}>
      <Box maxW="600px" mx="auto" px={4}>
        {/* Header */}
        <Flex justify="space-between" align="center" mb={8}>
          <Heading size="lg">📝 My Notes</Heading>
          <IconButton
            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
            onClick={toggleColorMode}
            variant="ghost"
          />
        </Flex>

        {/* Input */}
        <HStack mb={6}>
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Type your note..."
            onKeyPress={(e) => e.key === "Enter" && addNote()}
          />
          <Button colorScheme="teal" onClick={addNote}>
            Add
          </Button>
        </HStack>

        {/* Notes List */}
        <VStack spacing={3} align="stretch">
          {notes.length === 0 ? (
            <Text color="gray.500" textAlign="center">
              No notes yet. Add one!
            </Text>
          ) : (
            notes.map((n) => (
              <HStack
                key={n._id}
                p={4}
                bg={cardBg}
                borderRadius="xl"
                boxShadow="sm"
                justify="space-between"
              >
                <Text>{n.content}</Text>
                <IconButton
                  icon={<DeleteIcon />}
                  size="sm"
                  colorScheme="red"
                  variant="ghost"
                  onClick={() => deleteNote(n._id)}
                />
              </HStack>
            ))
          )}
        </VStack>
      </Box>
    </Box>
  );
}

export default App;

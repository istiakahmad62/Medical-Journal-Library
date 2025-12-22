import { topicList } from "../constants/topics";

export const getMatchedTopics = (inputText: string) => {
  return topicList.filter(
    (topic) =>
      inputText.toLowerCase() !== "" &&
      topic.value.toLowerCase().includes(inputText.toLowerCase())
  );
};

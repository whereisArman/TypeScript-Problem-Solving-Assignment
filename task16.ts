// Task 16 — Count Nested Comments
// Recursively count the total number of comments including all nested replies

interface CommentNode {
  id: number;
  replies: CommentNode[];
}

function countComments(comment: CommentNode): number {
  return 1 + comment.replies.reduce((sum, reply) => sum + countComments(reply), 0);
}

// Example Input
const rootComment: CommentNode = {
  id: 1,
  replies: [
    {
      id: 2,
      replies: [],
    },
    {
      id: 3,
      replies: [
        { id: 4, replies: [] } as CommentNode,
      ],
    },
  ],
};

// Example Output
const totalComments = countComments(rootComment);
console.log("Task 16 Output:", totalComments);
// 4

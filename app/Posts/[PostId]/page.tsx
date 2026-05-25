interface PostPageProps {
  params: { postId: string };
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <div>
      <h1>Post Detail Page</h1>
      <p>Post ID: {params.postId}</p>
    </div>
  );
}

interface CatchAllPageProps {
  params: { params: string[] };
}

export default function CatchAllPage({ params }: CatchAllPageProps) {
  return (
    <div>
      <h1>Catch All Route</h1>
      <p>Params: {JSON.stringify(params.params)}</p>
    </div>
  );
}

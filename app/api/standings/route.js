export async function GET() {
  const res = await fetch('https://api.football-data.org/v4/competitions/2000/standings', {
    headers: { 'X-Auth-Token': process.env.TOKEN },
  })
  return Response.json(await res.json(), { status: res.status })
}

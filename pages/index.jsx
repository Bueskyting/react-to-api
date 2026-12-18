import Head from 'next/head'
import axios from 'axios'
import Header from '../components/Header/Header'
import Wrapper from '../components/Wrapper/Wrapper'
import Card from '../components/Card/Card'

const Main = ({ games }) => {
  return (
    <div>
      <Head>
        <title>PC games</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header
        links={[
          { link: "https://www.youtube.com/@Fireship", title: "Tech news" },
          { link: "https://aws.amazon.com/what-is/api/#:~:text=APIs%20are%20mechanisms%20that%20enable,weather%20updates%20on%20your%20phone.", title: "What is an API" },
          { link: "https://www.mmobomb.com/api1/games?platform=pc", title: "Source" }
        ]}
      />
      <Wrapper>
        {games.length === 0 && <p>Could not load the games right now. Please try again later.</p>}
        {games.map((game) => (
          <Card key={game.id} game={game}/>
        ))}
      </Wrapper>
    </div>
  )
}

export default Main

const getServerSideProps = async () => {
  let games = []

  try {
    const res = await axios.get('https://www.mmobomb.com/api1/games?platform=pc', { timeout: 10000 })
    if (Array.isArray(res.data)) games = res.data
  } catch (error) {
    console.error('Fetching games failed:', error.message)
  }

  return {
    props: {
      games,
    },
  }
}

export { getServerSideProps }
import Nav from './components/nav/Nav'
import Intro from './components/sections/Intro'
import Identity from './components/sections/Identity'
import Forge from './components/sections/Forge'
import Studio from './components/sections/Studio'
import Connection from './components/sections/Connection'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Intro />
        <Identity />
        <Forge />
        <Studio />
        <Connection />
      </main>
    </>
  )
}

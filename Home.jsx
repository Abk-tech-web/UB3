import Container from "../components/Container";
import Button from "../components/Button";

export default function Home() {
  return (
    <div className="bg-[#050816] min-h-screen text-white">

      <section className="py-24">

        <Container>

          <p className="text-sky-400 uppercase tracking-widest">
            Web3 • AI • Decentralization
          </p>

          <h1 className="text-6xl font-black mt-6 leading-tight">
            Building the Future of
            <br />
            Decentralized Communities.
          </h1>

          <p className="mt-8 text-gray-400 max-w-2xl text-lg">
            UNBOUND DAO is creating the next generation ecosystem for
            builders, creators and communities through blockchain,
            artificial intelligence and decentralized governance.
          </p>

          <div className="mt-10 flex gap-5">

            <Button>
              Join Community
            </Button>

            <Button secondary>
              Learn More
            </Button>

          </div>

        </Container>

      </section>

    </div>
  );
}

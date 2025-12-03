import { prisma } from 'lib/prisma';

async function main() {
  const books = [
    { title: 'Mathematics 101', price: 120000 },
    { title: 'Physics Basics', price: 95000 },
  ];

  const bookCreationPromises = books.map((book) => {
    return prisma.book.create({
      data: {
        title: book.title,
        price: book.price,
      },
    });
  });
  await Promise.all(bookCreationPromises);

  console.log('Successfully created all books.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('Prisma disconnected.');
  })
  .catch(async (e) => {
    console.error('An error occurred during execution:', e);
    await prisma.$disconnect();
    process.exit(1);
  });

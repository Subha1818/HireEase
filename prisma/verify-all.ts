import { PrismaClient, VerificationStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.providerProfile.updateMany({
    where: {
      verificationStatus: { not: VerificationStatus.VERIFIED },
    },
    data: {
      verificationStatus: VerificationStatus.VERIFIED,
    },
  });

  console.log(`Updated ${result.count} provider profile(s) to VERIFIED.`);
}

main()
  .catch((error) => {
    console.error("Failed to verify provider profiles:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

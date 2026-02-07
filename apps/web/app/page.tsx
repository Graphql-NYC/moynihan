import { Container, Title, Text, Stack, Button, Group } from "@mantine/core";

export default function Home() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="xl" align="center" mt={100}>
        <Title order={1} size="3.5rem" ta="center">
          GraphQL NYC
        </Title>
        
        <Text size="xl" ta="center" c="dimmed" maw={600}>
          A community for GraphQL enthusiasts in New York City. Join us to learn, 
          share, and connect with fellow developers passionate about GraphQL.
        </Text>

        <Group mt="md">
          <Button size="lg" variant="filled">
            Join Us
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}

import { test, expect } from '@playwright/test';

test.describe('Board renders', () => {
  test('5 columns are visible with default titles', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('column-col-1')).toBeVisible();
    await expect(page.getByTestId('column-col-2')).toBeVisible();
    await expect(page.getByTestId('column-col-3')).toBeVisible();
    await expect(page.getByTestId('column-col-4')).toBeVisible();
    await expect(page.getByTestId('column-col-5')).toBeVisible();
  });

  test('default column titles are shown', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('column-title-col-1')).toHaveText('Backlog');
    await expect(page.getByTestId('column-title-col-5')).toHaveText('Done');
  });

  test('dummy cards are visible on load', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Define user personas')).toBeVisible();
    await expect(page.getByText('Project kickoff meeting')).toBeVisible();
  });
});

test.describe('Column rename', () => {
  test('clicking column title shows an input', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('column-title-col-1').click();
    await expect(page.getByTestId('column-title-input-col-1')).toBeVisible();
  });

  test('typing a new name and pressing Enter updates the title', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('column-title-col-1').click();
    const input = page.getByTestId('column-title-input-col-1');
    await input.fill('My Column');
    await input.press('Enter');
    await expect(page.getByTestId('column-title-col-1')).toHaveText('My Column');
  });

  test('pressing Escape cancels the rename', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('column-title-col-1').click();
    const input = page.getByTestId('column-title-input-col-1');
    await input.fill('Cancelled name');
    await input.press('Escape');
    await expect(page.getByTestId('column-title-col-1')).toHaveText('Backlog');
  });
});

test.describe('Card management', () => {
  test('clicking Add card shows the input form', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('add-card-btn-col-1').click();
    await expect(page.getByTestId('add-card-form-col-1')).toBeVisible();
  });

  test('typing a title and clicking Save adds the card to the column', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('add-card-btn-col-2').click();
    await page.getByTestId('add-card-input-col-2').fill('Brand new card');
    await page.getByTestId('add-card-save-col-2').click();
    await expect(page.getByText('Brand new card')).toBeVisible();
  });

  test('clicking the delete button removes the card', async ({ page }) => {
    await page.goto('/');
    // Hover over the card to reveal the delete button
    const card = page.getByTestId('card-card-1');
    await card.hover();
    await page.getByTestId('delete-card-card-1').click();
    await expect(page.getByTestId('card-card-1')).not.toBeVisible();
  });
});

test.describe('Card modal', () => {
  test('clicking a card opens the modal', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('card-card-1').click();
    await expect(page.getByTestId('modal-overlay')).toBeVisible();
  });

  test('modal shows the card title and details', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('card-card-1').click();
    await expect(page.getByTestId('modal-title-input')).toHaveValue('Define user personas');
  });

  test('editing and saving updates the card title', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('card-card-1').click();
    await page.getByTestId('modal-title-input').fill('Updated title');
    await page.getByTestId('modal-save-btn').click();
    await expect(page.getByTestId('modal-overlay')).not.toBeVisible();
    await expect(page.getByText('Updated title')).toBeVisible();
  });

  test('clicking Cancel closes the modal without saving', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('card-card-1').click();
    await page.getByTestId('modal-title-input').fill('Should not save');
    await page.getByTestId('modal-cancel-btn').click();
    await expect(page.getByTestId('modal-overlay')).not.toBeVisible();
    await expect(page.getByText('Define user personas')).toBeVisible();
  });
});

test.describe('Drag and drop', () => {
  test('dragging a card from one column to another moves it', async ({ page }) => {
    await page.goto('/');

    const card = page.getByTestId('card-card-1');
    const targetColumn = page.getByTestId('column-cards-col-2');

    const cardBox = await card.boundingBox();
    const targetBox = await targetColumn.boundingBox();

    if (!cardBox || !targetBox) throw new Error('Could not get bounding boxes');

    const sourceX = cardBox.x + cardBox.width / 2;
    const sourceY = cardBox.y + cardBox.height / 2;
    const targetX = targetBox.x + targetBox.width / 2;
    const targetY = targetBox.y + targetBox.height / 2;

    await page.mouse.move(sourceX, sourceY);
    await page.mouse.down();
    // Move in steps to trigger dnd-kit pointer sensor
    await page.mouse.move(sourceX + 10, sourceY + 10, { steps: 5 });
    await page.mouse.move(targetX, targetY, { steps: 20 });
    await page.mouse.up();

    // Card should now appear in column 2
    const col2Cards = page.getByTestId('column-cards-col-2');
    await expect(col2Cards.getByText('Define user personas')).toBeVisible();
  });
});

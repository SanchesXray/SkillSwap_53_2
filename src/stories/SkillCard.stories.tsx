import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SkillCard } from '../components/SkillCard'

async function loadImageFiles(paths: string[]): Promise<File[]> {
  const files = await Promise.all(
    paths.map(async (path) => {
      const response = await fetch(path)
      const blob = await response.blob()
      return new File([blob], path.split('/').pop() ?? 'image.png', { type: blob.type })
    }),
  )

  return files
}

const SKILL_IMAGES = [
  '/assets/skill-card/images/Main.png',
  '/assets/skill-card/images/1.png',
  '/assets/skill-card/images/2.png',
  '/assets/skill-card/images/3.png',
]

const meta = {
  title: 'Components/SkillCard',
  component: SkillCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Карточка навыка. В режиме просмотра сверху доступны действия (избранное, поделиться,' +
          'ещё) и кнопка «Предложить обмен». В режиме `isRegistration` вместо них показываются' +
          'кнопки «Редактировать» и «Готово» - это превью навыка на последнем шаге регистрации.',
      },
    },
  },
  argTypes: {
    images: {
      control: false,
      description: 'Массив `File` - превью строятся через `createObjectURL`',
    },
    isRegistration: { control: 'boolean' },
    isSubmitting: { control: 'boolean' },
  },
  args: {
    title: 'Игра на барабанах',
    category: 'Творчество и искусство / Музыка и звук',
    description:
      'Привет! Меня зовут Иван, и я барабанщик с 10-летним стажем. Научу основам игры на' +
      'ударной установке: постановке рук, базовым ритмам и первым сбивкам. Помогу подобрать' +
      'палочки и составить план занятий.',
    isRegistration: false,
    isSubmitting: false,
    onSubmit: fn(),
    onClose: fn(),
  },
  decorators: [
    (Story) => (
      <div className="max-w-5xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SkillCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Без изображений',
}

export const WithImages: Story = {
  name: 'С галереей',
  loaders: [async () => ({ images: await loadImageFiles(SKILL_IMAGES) })],
  render: (args, { loaded }) => <SkillCard {...args} images={loaded.images as File[]} />,
}

export const WithExtraImagesCounter: Story = {
  name: 'Счётчик лишних фото',
  loaders: [
    async () => ({
      images: await loadImageFiles([...SKILL_IMAGES, ...SKILL_IMAGES.slice(1)]),
    }),
  ],
  render: (args, { loaded }) => <SkillCard {...args} images={loaded.images as File[]} />,
}

export const Registration: Story = {
  name: 'Превью при регистрации',
  args: { isRegistration: true },
  loaders: [async () => ({ images: await loadImageFiles(SKILL_IMAGES) })],
  render: (args, { loaded }) => <SkillCard {...args} images={loaded.images as File[]} />,
}

export const Submitting: Story = {
  name: 'Сохранение',
  args: { isRegistration: true, isSubmitting: true },
}

export const LongDescription: Story = {
  name: 'Длинное описание',
  args: {
    description:
      'Привет! Меня зовут Иван, и я барабанщик с 10-летним стажем. Играю в двух коллективах,' +
      'выступаю на городских площадках и преподаю с 2018 года. На занятиях разберём постановку' +
      'рук, метроном, базовые ритмы рока и фанка, первые сбивки и координацию. Отдельно' +
      'поговорим о том, как заниматься дома, чтобы не мешать соседям, и как выбрать первую' +
      'установку или электронные барабаны. Взамен хочу подтянуть разговорный английский.',
  },
}

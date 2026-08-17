import { useState, type FormEvent, type ReactNode } from 'react'
import type { Category, CoverPreset, NewCampaignInput, WalletSession } from '../types'
import { CATEGORIES, COVER_PRESETS } from '../types'
import { Button } from './Button'
import { todayIsoDate } from './format'

type CreateCampaignProps = {
  wallet: WalletSession | null
  onConnect: () => void
  onCreate: (input: NewCampaignInput) => void
  onCancel: () => void
}

export function CreateCampaign({
  wallet,
  onConnect,
  onCreate,
  onCancel,
}: CreateCampaignProps) {
  const [title, setTitle] = useState('')
  const [blurb, setBlurb] = useState('')
  const [goalEth, setGoalEth] = useState('10')
  const [deadline, setDeadline] = useState('')
  const [category, setCategory] = useState<Category>('Public Goods')
  const [presetIndex, setPresetIndex] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const firstCover: CoverPreset = COVER_PRESETS[0]
  const preset: CoverPreset = COVER_PRESETS[presetIndex] ?? firstCover

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    setError(null)
    const goal = Number(goalEth)
    if (title.trim().length < 3) {
      setError('Give the raise a title.')
      return
    }
    if (blurb.trim().length < 12) {
      setError('Add a short blurb so backers know the thesis.')
      return
    }
    if (!Number.isFinite(goal) || goal <= 0) {
      setError('Goal must be a positive ETH amount.')
      return
    }
    if (deadline.length === 0 || deadline < todayIsoDate()) {
      setError('Pick a deadline today or later.')
      return
    }

    onCreate({
      title: title.trim(),
      blurb: blurb.trim(),
      goalEth: goal,
      deadline,
      category,
      coverEmoji: preset.emoji,
      coverColor: preset.color,
    })
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
        New raise
      </p>
      <h1 className="mt-2 font-display text-4xl text-cream">Launch a campaign</h1>
      <p className="mt-3 max-w-xl text-fog">
        This form writes to local storage only. The companion Solidity file
        shows how the same lifecycle would look on-chain.
      </p>

      {wallet === null ? (
        <div className="mt-10 rounded-sm border border-line bg-panel p-8">
          <p className="text-cream">Connect a wallet to set the creator address.</p>
          <Button className="mt-5" onClick={onConnect}>
            Connect wallet
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-sm border border-line bg-panel p-6"
        >
          <Field label="Title">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Helios Mesh"
              className={inputClass}
            />
          </Field>
          <Field label="Blurb">
            <textarea
              value={blurb}
              onChange={(event) => setBlurb(event.target.value)}
              rows={4}
              placeholder="What is being built, and why now?"
              className={`${inputClass} resize-y`}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Goal (ETH)">
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={goalEth}
                onChange={(event) => setGoalEth(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Deadline">
              <input
                type="date"
                min={todayIsoDate()}
                value={deadline}
                onChange={(event) => setDeadline(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Category">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as Category)}
              className={inputClass}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
          <div>
            <p className="text-[11px] tracking-[0.16em] text-fog uppercase">
              Cover
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {COVER_PRESETS.map((item, index) => {
                const selected = index === presetIndex
                return (
                  <button
                    key={`${item.emoji}-${item.color}`}
                    type="button"
                    onClick={() => setPresetIndex(index)}
                    className={`flex h-16 items-center justify-center rounded-sm border text-2xl ${
                      selected ? 'border-gold ring-1 ring-gold/40' : 'border-line'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${item.color}, #0a0908)`,
                    }}
                    aria-label={`Cover ${item.emoji}`}
                  >
                    {item.emoji}
                  </button>
                )
              })}
            </div>
          </div>
          {error !== null ? <p className="text-sm text-molten">{error}</p> : null}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit">Publish campaign</Button>
            <Button type="button" variant="line" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </section>
  )
}

const inputClass =
  'mt-2 w-full rounded-sm border border-line bg-ink px-3 py-2.5 text-sm text-cream outline-none focus:border-gold/50'

function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="block text-[11px] tracking-[0.16em] text-fog uppercase">
      {label}
      {children}
    </label>
  )
}

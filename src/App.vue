<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import packageJson from '../package.json'
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut, type User } from 'firebase/auth'
import { collection, deleteDoc, deleteField, doc, getDoc, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { auth, db, googleProvider, firebaseConfigured } from './lib/firebase'
import type {
  DayPlan,
  IngredientQuantityUnit,
  Meal,
  MealCategory,
  MealIngredient,
  MealType,
  PlannedMeal,
  PlannedExtraMeal,
  NutrientKey,
  NutritionBasis,
  ShoppingStatus,
  Store,
} from './types'
import { emptyNutrition, normalizeNutrition, summarizeNutrition } from './lib/nutrition'
import {
  ChefHat, Utensils, Plus, ChevronLeft, ChevronRight, Sun, Moon,
  Search, LogOut, X, Trash2, Pencil, Sparkles, ShoppingBasket,
  List, LayoutGrid,
  Check, Store as StoreIcon, House, ShoppingCart, SlidersHorizontal, ChartPie,
  ChevronUp, ChevronDown, Eye,
} from '@lucide/vue'

const appVersion = packageJson.version
const user = ref<User | null>(null)
const access = ref(false)
const checking = ref(true)
const authError = ref('')
const meals = ref<Meal[]>([])
const stores = ref<Store[]>([])
const plans = ref<Record<string, DayPlan>>({})
const activeTab = ref<'home' | 'meals' | 'shopping' | 'insights'>('home')
const theme = ref<'dark' | 'light'>((localStorage.getItem('diet-theme') as 'dark' | 'light') || 'dark')
const search = ref('')
const excludeVariableMeals = ref(true)
const mobilePlanView = ref<'inline' | 'grid'>('inline')
type NutritionSex = 'female' | 'male' | ''
type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'high'
type NutritionProfile = { weightKg: number; heightCm: number; age: number | null; sex: NutritionSex; activityLevel: ActivityLevel }
type NutritionTarget = { min: number | null; max: number | null; goal: number }
type PlannedQuantityDraft = {
  key: string
  name: string
  quantity: string
  baseQuantity: string
  quantityUnit: IngredientQuantityUnit
}
type PlannedMealEditor = {
  dateKey: string
  type: MealType
  mealId: string
  mealName: string
  ingredients: PlannedQuantityDraft[]
}
const nutritionProfile = ref<NutritionProfile>({ weightKg: 60, heightCm: 170, age: null, sex: '', activityLevel: 'sedentary' })
const showNutritionProfile = ref(false)
const nutritionProfileSaving = ref(false)
const nutritionProfileMessage = ref('')
const modal = ref(false)
const plannedMealEditor = ref<PlannedMealEditor | null>(null)
const plannedMealSaving = ref(false)
const plannedMealEditorError = ref('')
const plannedMealDraftChanged = computed(() => plannedMealEditor.value?.ingredients.some(ingredient =>
  normalizeQuantity(ingredient.quantity, ingredient.quantityUnit) !== ingredient.baseQuantity,
) ?? false)
type ExtraMealsEditor = { dateKey: string; meals: PlannedExtraMeal[] }
const extraMealsEditor = ref<ExtraMealsEditor | null>(null)
const extraMealSelection = ref('')
const extraMealsSaving = ref(false)
const extraMealsError = ref('')
const editing = ref<Meal | null>(null)
const viewing = ref(false)
const openPickerKey = ref<string | null>(null)
const dropdownAnchor = ref<HTMLElement | null>(null)
const dropdownStyle = ref<Record<string, string>>({ visibility: 'hidden' })
const form = ref({
  name: '',
  category: 'main' as MealCategory,
  variable: false,
  ingredients: [] as Array<MealIngredient & { localId: string }>,
})
const addingStoreFor = ref<string | null>(null)
const newStoreName = ref('')
const showReusableIngredients = ref(false)
const reusableIngredientSearch = ref('')
const shoppingStatuses = ref<Record<string, ShoppingStatus>>({})
const storePriorityOrder = ref<string[]>([])
const storePriorityDraft = ref<string[]>([])
const storePriorityModal = ref(false)

const orderedStores = computed(() => {
  const byId = new Map(stores.value.map(store => [store.id, store]))
  const configured = storePriorityOrder.value
    .map(id => byId.get(id))
    .filter((store): store is Store => !!store)
  const configuredIds = new Set(configured.map(store => store.id))
  // New shops are appended alphabetically; deleted shops disappear from the effective order.
  return [...configured, ...stores.value.filter(store => !configuredIds.has(store.id))]
})
const priorityModalStores = computed(() => {
  const byId = new Map(stores.value.map(store => [store.id, store]))
  return storePriorityDraft.value
    .map(id => byId.get(id))
    .filter((store): store is Store => !!store)
})

const mealTypes: MealType[] = ['breakfast', 'lunch', 'snack', 'dinner']
const tabLabels = { home: 'Home', meals: 'Meals', shopping: 'Shopping', insights: 'Insights' } as const
const mealTypeLabels: Record<MealType, string> = { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack', dinner: 'Dinner' }
const mealTimes = ['10:00', '13:00', '16:00', '20:00']
const today = new Date()
const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const todayKey = dateKey(today)
const planStartDate = new Date(2026, 10, 16)
const planStartKey = '2026-11-16'
const planningReferenceDate = today < planStartDate ? planStartDate : today
const planDefaultDate = new Date(today)
if (today.getDay() === 6) planDefaultDate.setDate(planDefaultDate.getDate() + 2)
else if (today.getDay() === 0) planDefaultDate.setDate(planDefaultDate.getDate() + 1)
const selectedDate = ref(new Date(planDefaultDate < planStartDate ? planStartDate : planDefaultDate))
const shoppingWeekSelection = ref<'this' | 'next'>(today.getDay() === 0 || today.getDay() === 6 ? 'next' : 'this')
const excludeAlreadyAtHome = ref(true)
const currentKey = computed(() => dateKey(selectedDate.value))

watch(
  () => [activeTab.value, mobilePlanView.value, access.value, checking.value, dateKey(selectedDate.value)] as const,
  async () => {
    await nextTick()
    if (window.matchMedia('(max-width: 650px)').matches &&
      activeTab.value === 'home' &&
      mobilePlanView.value === 'inline' &&
      access.value &&
      !checking.value) {
      document.querySelector<HTMLElement>(`[data-day-key="${todayKey}"]`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      })
    }
  },
  { flush: 'post' },
)
const dateFromKey = (key: string) => {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}
const startOfWeek = (date: Date) => {
  const result = new Date(date)
  result.setHours(0, 0, 0, 0)
  result.setDate(result.getDate() - ((result.getDay() + 6) % 7))
  return result
}
const planStartWeekKey = dateKey(startOfWeek(planStartDate))
const selectedShoppingWeek = computed(() => {
  const monday = startOfWeek(today)
  if (shoppingWeekSelection.value === 'next') monday.setDate(monday.getDate() + 7)
  return dateKey(monday)
})
const canGoToPreviousWeek = computed(() => dateKey(startOfWeek(selectedDate.value)) > planStartWeekKey)
const dateLabel = (date: Date) => new Intl.DateTimeFormat('en-US', {
  weekday: 'short', day: 'numeric', month: 'short',
}).format(date)
const fullDate = (date: Date) => new Intl.DateTimeFormat('en-US', {
  weekday: 'long', day: 'numeric', month: 'long',
}).format(date)
const monthDay = (date: Date) => new Intl.DateTimeFormat('en-US', {
  day: 'numeric', month: 'short',
}).format(date)
const reusableIngredients = computed(() => {
  const uniqueIngredients = new Map<string, MealIngredient & { key: string; sourceMeals: string[] }>()

  meals.value.forEach(meal => {
    if (editing.value?.id === meal.id) return
    normalizedIngredients(meal.ingredients).filter(ingredient => !ingredient.secondary).forEach(ingredient => {
      const key = JSON.stringify([
        ingredient.name.trim().toLocaleLowerCase(),
        ingredient.quantity,
        ingredient.quantityUnit,
        [...ingredient.storeIds].sort(),
        ingredient.nutritionBasis || '100g',
        ingredient.nutrition || null,
      ])
      const existing = uniqueIngredients.get(key)
      if (existing) {
        if (!existing.sourceMeals.includes(meal.name)) existing.sourceMeals.push(meal.name)
        return
      }
      uniqueIngredients.set(key, {
        ...ingredient,
        storeIds: [...ingredient.storeIds],
        ...(ingredient.nutrition ? { nutrition: { ...ingredient.nutrition } } : {}),
        key,
        sourceMeals: [meal.name],
      })
    })
  })

  const query = reusableIngredientSearch.value.trim().toLocaleLowerCase()
  return [...uniqueIngredients.values()]
    .filter(ingredient => !query || ingredient.name.toLocaleLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name) || a.sourceMeals[0].localeCompare(b.sourceMeals[0]))
})
const sortedMeals = computed(() => meals.value
  .filter(meal => !excludeVariableMeals.value || !meal.variable)
  .filter(meal => meal.name.toLowerCase().includes(search.value.toLowerCase()))
  .sort((a, b) => a.name.localeCompare(b.name)))
const weekDays = computed(() => {
  const monday = startOfWeek(selectedDate.value)
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday)
    day.setDate(monday.getDate() + index)
    return day
  })
})
const selectedWeekRange = computed(() => {
  const first = weekDays.value[0]
  const last = weekDays.value[6]
  const firstMonth = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(first)
  const sameMonth = first.getMonth() === last.getMonth() && first.getFullYear() === last.getFullYear()
  return sameMonth
    ? `${firstMonth} ${first.getDate()}–${last.getDate()}`
    : `${monthDay(first)} – ${monthDay(last)}`
})
const nutrientMetrics = computed(() => [
  { key: 'calories' as const, label: 'Calories', shortLabel: 'kcal', unit: 'kcal' },
  { key: 'carbs' as const, label: 'Carbohydrates', shortLabel: 'Carbs', unit: 'g' },
  { key: 'protein' as const, label: 'Protein', shortLabel: 'Protein', unit: 'g' },
  { key: 'fat' as const, label: 'Fat', shortLabel: 'Fat', unit: 'g' },
  { key: 'fiber' as const, label: 'Fiber', shortLabel: 'Fiber', unit: 'g' },
  { key: 'salt' as const, label: 'Salt', shortLabel: 'Salt', unit: 'g' },
])
const insightDays = computed(() => weekDays.value.map(date => {
  const key = dateKey(date)
  const plannedMeals = mealTypes.flatMap(type => {
    const planned = plans.value[key]?.meals?.[type]
    if (!planned) return []
    const meal = meals.value.find(item => item.id === planned.mealId)
    const ingredients = meal ? plannedIngredients(planned, meal) : []
    return [{
      key: type,
      label: mealTypeLabels[type],
      name: meal?.name || planned.mealName,
      ingredients,
      nutrition: summarizeNutrition(ingredients),
    }]
  })
  const extraMeals = (plans.value[key]?.extraMeals || []).map(planned => {
    const meal = meals.value.find(item => item.id === planned.mealId)
    const ingredients = meal ? plannedIngredients(planned, meal) : []
    return {
      key: `extra-${planned.id}`,
      label: 'Extra',
      name: meal?.name || planned.mealName,
      ingredients,
      nutrition: summarizeNutrition(ingredients),
    }
  })
  const allMeals = [...plannedMeals, ...extraMeals]
  return {
    date,
    key,
    meals: allMeals,
    nutrition: summarizeNutrition(allMeals.flatMap(meal => meal.ingredients)),
  }
}))
const insightWeekNutrition = computed(() =>
  summarizeNutrition(insightDays.value.flatMap(day => day.meals.flatMap(meal => meal.ingredients))),
)
const activityFactors: Record<ActivityLevel, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725 }
const isNutritionProfileComplete = computed(() => {
  const profile = nutritionProfile.value
  return Number.isFinite(profile.weightKg) && profile.weightKg >= 20 && profile.weightKg <= 300 &&
    Number.isFinite(profile.heightCm) && profile.heightCm >= 120 && profile.heightCm <= 230 &&
    typeof profile.age === 'number' && Number.isInteger(profile.age) && profile.age >= 19 && profile.age <= 78 &&
    (profile.sex === 'female' || profile.sex === 'male')
})
const dailyNutritionTargets = computed<Record<NutrientKey, NutritionTarget> | null>(() => {
  if (!isNutritionProfileComplete.value) return null
  const profile = nutritionProfile.value
  const restingEnergy = 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age! +
    (profile.sex === 'male' ? 5 : -161)
  const calories = Math.round(restingEnergy * activityFactors[profile.activityLevel])
  const carbsMin = calories * 0.45 / 4
  const carbsMax = calories * 0.60 / 4
  const fatMin = calories * 0.20 / 9
  const fatMax = calories * 0.35 / 9
  return {
    calories: { min: calories * 0.9, max: calories * 1.1, goal: calories },
    carbs: { min: carbsMin, max: carbsMax, goal: (carbsMin + carbsMax) / 2 },
    protein: { min: profile.weightKg * 0.83, max: null, goal: profile.weightKg * 0.83 },
    fat: { min: fatMin, max: fatMax, goal: (fatMin + fatMax) / 2 },
    fiber: { min: 25, max: null, goal: 25 },
    salt: { min: null, max: 5, goal: 5 },
  }
})
const selectedWeekStartKey = computed(() => dateKey(startOfWeek(selectedDate.value)))
const currentWeekEndDate = new Date(startOfWeek(planningReferenceDate))
currentWeekEndDate.setDate(currentWeekEndDate.getDate() + 6)
const currentWeekEndKey = dateKey(currentWeekEndDate)
const weekKeyFor = (key: string) => dateKey(startOfWeek(dateFromKey(key)))

function plannedOccurrencesForDay(day: DayPlan, mealId: string): number {
  const regularOccurrences = Object.values(day.meals || {}).filter(planned => planned?.mealId === mealId).length
  const extraOccurrences = (day.extraMeals || []).filter(planned => planned.mealId === mealId).length
  return regularOccurrences + extraOccurrences
}

function thisWeekFrequencyFor(mealId: string): number {
  return Object.entries(plans.value).reduce((total, [key, day]) => {
    if (weekKeyFor(key) !== selectedWeekStartKey.value) return total
    return total + plannedOccurrencesForDay(day, mealId)
  }, 0)
}

function averageFrequencyFor(mealId: string): number {
  const matchingDays = Object.entries(plans.value)
    .filter(([key, day]) => key >= planStartKey && key <= currentWeekEndKey &&
      plannedOccurrencesForDay(day, mealId) > 0)
    .sort(([a], [b]) => a.localeCompare(b))
  if (!matchingDays.length) return 0

  const firstWeekDate = startOfWeek(dateFromKey(matchingDays[0][0]))
  const currentWeekDate = startOfWeek(planningReferenceDate)
  const firstUtcDay = Date.UTC(firstWeekDate.getFullYear(), firstWeekDate.getMonth(), firstWeekDate.getDate())
  const currentUtcDay = Date.UTC(currentWeekDate.getFullYear(), currentWeekDate.getMonth(), currentWeekDate.getDate())
  const elapsedWeeks = Math.floor((currentUtcDay - firstUtcDay) / (7 * 24 * 60 * 60 * 1000)) + 1
  const totalOccurrences = matchingDays.reduce((total, [, day]) =>
    total + plannedOccurrencesForDay(day, mealId), 0)
  return Number((totalOccurrences / Math.max(1, elapsedWeeks)).toFixed(1))
}

function frequencyTone(value: number): 'low' | 'medium' | 'high' {
  if (value >= 3) return 'high'
  if (value >= 1.5) return 'medium'
  return 'low'
}

function normalizeGramQuantity(value: unknown): string {
  if (typeof value !== 'string' && typeof value !== 'number') return ''
  const raw = String(value).trim()
  if (!raw) return ''
  // Accept legacy values such as "200 g" or "0.5 kg" and normalize them to grams.
  const match = raw.match(/^([0-9]+(?:[.,][0-9]+)?)\s*(g|gr|grammi|grams|kg|kilogrammi|kilograms)?$/i)
  if (!match) return ''
  const amount = Number(match[1].replace(',', '.'))
  const grams = /^k/i.test(match[2] || '') ? amount * 1000 : amount
  return Number.isFinite(grams) && grams >= 0 ? String(Number(grams.toFixed(3))) : ''
}

function normalizeUnitQuantity(value: unknown): string {
  if (typeof value !== 'string' && typeof value !== 'number') return ''
  const raw = String(value).trim()
  if (!raw) return ''
  const match = raw.match(/^([0-9]+(?:[.,][0-9]+)?)\s*(?:u|unit(?:à|a)?|units?|pcs?|pieces?|pezzi)?$/i)
  if (!match) return ''
  const amount = Number(match[1].replace(',', '.'))
  return Number.isFinite(amount) && amount >= 0 ? String(Number(amount.toFixed(3))) : ''
}

function normalizeQuantity(value: unknown, unit: IngredientQuantityUnit): string {
  return unit === 'unit' ? normalizeUnitQuantity(value) : normalizeGramQuantity(value)
}

function normalizedIngredients(raw: unknown): MealIngredient[] {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => {
    if (typeof item === 'string') return { name: item, quantity: '', quantityUnit: 'g' as const, storeIds: [], nutritionBasis: '100g' as const }
    if (item && typeof item === 'object') {
      const ingredient = item as {
        name?: unknown
        quantity?: unknown
        quantityUnit?: unknown
        storeId?: unknown
        storeIds?: unknown
        nutrition?: unknown
        nutritionBasis?: unknown
        secondary?: unknown
      }
      const legacyStoreIds = typeof ingredient.storeId === 'string' && ingredient.storeId ? [ingredient.storeId] : []
      const storeIds = Array.isArray(ingredient.storeIds)
        ? ingredient.storeIds.filter((storeId): storeId is string => typeof storeId === 'string' && !!storeId)
        : legacyStoreIds
      const quantityUnit: IngredientQuantityUnit = ingredient.quantityUnit === 'unit' ? 'unit' : 'g'
      const nutrition = normalizeNutrition(ingredient.nutrition)
      const nutritionBasis: NutritionBasis = ingredient.nutritionBasis === 'unit' ||
        (!ingredient.nutritionBasis && quantityUnit === 'unit') ? 'unit' : '100g'
      return {
        name: typeof ingredient.name === 'string' ? ingredient.name : '',
        quantity: normalizeQuantity(ingredient.quantity, quantityUnit),
        quantityUnit,
        storeIds: ingredient.secondary === true ? [] : [...new Set(storeIds)],
        secondary: ingredient.secondary === true,
        nutritionBasis,
        ...(ingredient.secondary !== true && nutrition ? { nutrition } : {}),
      }
    }
    return { name: '', quantity: '', quantityUnit: 'g' as const, storeIds: [], nutritionBasis: '100g' as const }
  }).filter(item => item.name.trim())
}

function plannedIngredientKey(ingredients: readonly Pick<MealIngredient, 'name'>[], index: number): string {
  const normalizedName = ingredients[index]?.name.trim().toLowerCase() || `ingredient-${index}`
  const duplicateIndex = ingredients.slice(0, index)
    .filter(ingredient => ingredient.name.trim().toLowerCase() === normalizedName).length
  return `${encodeURIComponent(normalizedName).split('.').join('%2E')}:${duplicateIndex}`
}

function plannedIngredients(planned: PlannedMeal, meal: Meal): MealIngredient[] {
  const ingredients = normalizedIngredients(meal.ingredients)
  const overrides = planned.ingredientQuantities || {}
  return ingredients.map((ingredient, index) => {
    const key = plannedIngredientKey(ingredients, index)
    return {
      ...ingredient,
      quantity: Object.prototype.hasOwnProperty.call(overrides, key)
        ? normalizeQuantity(overrides[key], ingredient.quantityUnit)
        : ingredient.quantity,
    }
  })
}

let stopMeals: (() => void) | undefined
let stopPlans: (() => void) | undefined
let stopStores: (() => void) | undefined
let stopShopping: (() => void) | undefined
let unsubscribeAuth: (() => void) | undefined

function subscribe() {
  if (!db) return
  stopMeals?.()
  stopPlans?.()
  stopStores?.()
  stopShopping?.()
  stopMeals = onSnapshot(query(collection(db, 'meals'), orderBy('name')), snapshot => {
    meals.value = snapshot.docs.map(item => {
      const data = item.data()
      return {
        id: item.id,
        name: String(data.name || ''),
        category: data.category === 'snack' ? 'snack' : 'main',
        ingredients: normalizedIngredients(data.ingredients),
        variable: data.variable === true,
        createdAt: data.createdAt,
      }
    })
  })
  stopPlans = onSnapshot(collection(db, 'plan'), snapshot => {
    const next: Record<string, DayPlan> = {}
    snapshot.docs.forEach(item => {
      const data = item.data()
      next[item.id] = {
        id: item.id,
        date: String(data.date || item.id),
        meals: data.meals || {},
        extraMeals: Array.isArray(data.extraMeals) ? data.extraMeals as PlannedExtraMeal[] : [],
      }
    })
    plans.value = next
  })
  stopStores = onSnapshot(query(collection(db, 'stores'), orderBy('name')), snapshot => {
    stores.value = snapshot.docs.map(item => ({ id: item.id, name: String(item.data().name || '') }))
  })
  stopShopping = onSnapshot(doc(db, 'shoppingLists', 'current'), snapshot => {
    const data = snapshot.data() || {}
    const storedStatuses = (data.statuses || {}) as Record<string, string>
    const storedPriorityOrder = Array.isArray(data.storePriorityOrder)
      ? data.storePriorityOrder.filter((storeId): storeId is string => typeof storeId === 'string' && !!storeId)
      : []
    shoppingStatuses.value = Object.fromEntries(
      Object.entries(storedStatuses).map(([key, status]) => [key, status === 'todo' ? 'buy' : status]),
    ) as Record<string, ShoppingStatus>
    storePriorityOrder.value = [...new Set(storedPriorityOrder)]
  })
}

function resetNutritionProfile() {
  nutritionProfile.value = { weightKg: 60, heightCm: 170, age: null, sex: '', activityLevel: 'sedentary' }
  nutritionProfileMessage.value = ''
}
function loadNutritionProfile(raw: unknown) {
  if (typeof raw !== 'object' || raw === null) {
    resetNutritionProfile()
    return
  }
  const data = raw as Record<string, unknown>
  nutritionProfile.value = {
    weightKg: typeof data.weightKg === 'number' && Number.isFinite(data.weightKg) ? data.weightKg : 60,
    heightCm: typeof data.heightCm === 'number' && Number.isFinite(data.heightCm) ? data.heightCm : 170,
    age: typeof data.age === 'number' && Number.isInteger(data.age) ? data.age : null,
    sex: data.sex === 'female' || data.sex === 'male' ? data.sex : '',
    activityLevel: data.activityLevel === 'light' || data.activityLevel === 'moderate' || data.activityLevel === 'high' ? data.activityLevel : 'sedentary',
  }
  nutritionProfileMessage.value = ''
}
async function saveNutritionProfile() {
  if (!db || !user.value || !isNutritionProfileComplete.value || nutritionProfileSaving.value) return
  nutritionProfileSaving.value = true
  nutritionProfileMessage.value = ''
  try {
    await updateDoc(doc(db, 'users', user.value.uid), {
      nutritionProfile: {
        weightKg: nutritionProfile.value.weightKg,
        heightCm: nutritionProfile.value.heightCm,
        age: nutritionProfile.value.age,
        sex: nutritionProfile.value.sex,
        activityLevel: nutritionProfile.value.activityLevel,
      },
    })
    nutritionProfileMessage.value = 'Reference profile saved.'
  } catch (error) {
    console.error('Unable to save nutrition profile:', error)
    nutritionProfileMessage.value = 'Could not save the profile. Check Firestore permissions.'
  } finally {
    nutritionProfileSaving.value = false
  }
}

async function checkAccess(currentUser: User) {
  if (!db) {
    checking.value = false
    return
  }
  try {
    const snapshot = await getDoc(doc(db, 'users', currentUser.uid))
    const userData = snapshot.exists() ? snapshot.data() : undefined
    access.value = userData?.enabled === true
    if (userData && access.value) {
      loadNutritionProfile(userData.nutritionProfile)
      subscribe()
    }
  } catch (error) {
    console.error('Unable to verify user access:', error)
    access.value = false
  } finally {
    checking.value = false
  }
}

function closePicker() {
  openPickerKey.value = null
  dropdownAnchor.value = null
  dropdownStyle.value = { visibility: 'hidden' }
}
function closePickerOnOutsideClick() {
  closePicker()
}
function updateDropdownPosition() {
  const anchor = dropdownAnchor.value
  if (!anchor || !anchor.isConnected || !openPickerKey.value) return

  const rect = anchor.getBoundingClientRect()
  const menu = document.querySelector<HTMLElement>('.dropdown-menu-portal')
  const isQuantityMenu = openPickerKey.value.startsWith('quantity-')
  const preferredMaxHeight = isQuantityMenu ? 140 : 245
  const menuHeight = Math.min(menu?.scrollHeight || preferredMaxHeight, preferredMaxHeight)
  const gap = 7
  const viewportPadding = 8
  const spaceBelow = Math.max(0, window.innerHeight - rect.bottom - gap - viewportPadding)
  const spaceAbove = Math.max(0, rect.top - gap - viewportPadding)
  const openAbove = spaceBelow < menuHeight && spaceAbove > spaceBelow
  const availableHeight = openAbove ? spaceAbove : spaceBelow
  const maxHeight = Math.min(preferredMaxHeight, availableHeight)
  const visibleMenuHeight = Math.min(menuHeight, maxHeight)
  const top = openAbove
    ? Math.max(viewportPadding, rect.top - gap - visibleMenuHeight)
    : Math.min(window.innerHeight - viewportPadding, rect.bottom + gap)
  const width = Math.min(isQuantityMenu ? 172 : rect.width, window.innerWidth - viewportPadding * 2)
  const preferredLeft = isQuantityMenu ? rect.right - width : rect.left
  const left = Math.max(viewportPadding, Math.min(preferredLeft, window.innerWidth - width - viewportPadding))

  dropdownStyle.value = {
    top: `${top}px`,
    left: `${left}px`,
    width: `${width}px`,
    maxHeight: `${maxHeight}px`,
    visibility: 'visible',
  }
}

onMounted(() => {
  document.addEventListener('click', closePickerOnOutsideClick)
  document.addEventListener('scroll', updateDropdownPosition, true)
  window.addEventListener('resize', updateDropdownPosition)
  if (!auth || !db) {
    checking.value = false
    return
  }
  unsubscribeAuth = onAuthStateChanged(auth, async currentUser => {
    user.value = currentUser
    access.value = false
    checking.value = true
    stopMeals?.()
    stopPlans?.()
    stopStores?.()
    stopShopping?.()
    meals.value = []
    plans.value = {}
    stores.value = []
    shoppingStatuses.value = {}
    storePriorityOrder.value = []
    storePriorityDraft.value = []
    resetNutritionProfile()
    showNutritionProfile.value = false
    if (currentUser) await checkAccess(currentUser)
    else checking.value = false
  })
})
onUnmounted(() => {
  document.removeEventListener('click', closePickerOnOutsideClick)
  document.removeEventListener('scroll', updateDropdownPosition, true)
  window.removeEventListener('resize', updateDropdownPosition)
  unsubscribeAuth?.()
  stopMeals?.()
  stopPlans?.()
  stopStores?.()
  stopShopping?.()
})

watch(theme, value => {
  document.documentElement.dataset.theme = value
  localStorage.setItem('diet-theme', value)
}, { immediate: true })

async function login() {
  if (!auth) return
  authError.value = ''
  try {
    await signInWithPopup(auth, googleProvider)
  } catch (error) {
    authError.value = error instanceof Error ? error.message : 'Authentication failed'
  }
}
async function logout() {
  if (auth) await firebaseSignOut(auth)
}
async function togglePicker(key: string, event: MouseEvent) {
  if (openPickerKey.value === key) {
    closePicker()
    return
  }

  openPickerKey.value = key
  dropdownAnchor.value = event.currentTarget as HTMLElement
  dropdownStyle.value = { visibility: 'hidden' }
  await nextTick()
  updateDropdownPosition()
}
function selectShoppingWeek(week: 'this' | 'next') {
  shoppingWeekSelection.value = week
  closePicker()
}
function selectExtraMeal(mealId: string) {
  extraMealSelection.value = mealId
  closePicker()
}
function pickPlanMeal(date: Date, type: MealType, mealId: string) {
  void setPlan(date, type, mealId)
  closePicker()
}
function clearPlanMeal(date: Date, type: MealType) {
  void setPlan(date, type, '')
  closePicker()
}
function plannedMeal(dayKey: string, type: MealType): Meal | undefined {
  const mealId = plans.value[dayKey]?.meals?.[type]?.mealId
  return meals.value.find(meal => meal.id === mealId)
}
function mealCategoryForSlot(type: MealType): MealCategory {
  return type === 'breakfast' || type === 'snack' ? 'snack' : 'main'
}
function mealsForPlanSlot(type: MealType): Meal[] {
  const category = mealCategoryForSlot(type)
  return meals.value.filter(meal => meal.category === category)
}
function plannedMealName(dayKey: string, type: MealType): string | undefined {
  const planned = plans.value[dayKey]?.meals?.[type]
  if (!planned) return undefined
  return meals.value.find(meal => meal.id === planned.mealId)?.name || planned.mealName || undefined
}
function openExtraMealsEditor(day: Date) {
  closePicker()
  const key = dateKey(day)
  extraMealsEditor.value = {
    dateKey: key,
    meals: (plans.value[key]?.extraMeals || []).map(meal => ({
      ...meal,
      ...(meal.ingredientQuantities ? { ingredientQuantities: { ...meal.ingredientQuantities } } : {}),
    })),
  }
  extraMealSelection.value = ''
  extraMealsError.value = ''
}
function addExtraMealToDay() {
  const editor = extraMealsEditor.value
  const meal = meals.value.find(item => item.id === extraMealSelection.value)
  if (!editor || !meal) return
  editor.meals.push({ id: crypto.randomUUID(), mealId: meal.id, mealName: meal.name })
  extraMealSelection.value = ''
}
function removeExtraMealFromDay(id: string) {
  if (!extraMealsEditor.value) return
  extraMealsEditor.value.meals = extraMealsEditor.value.meals.filter(meal => meal.id !== id)
}
function extraMealCategoryLabel(planned: PlannedExtraMeal): string {
  const meal = meals.value.find(item => item.id === planned.mealId)
  if (!meal) return 'Saved dish'
  return meal.category === 'snack' ? 'Snack' : 'Main dish'
}
function closeExtraMealsEditor() {
  if (!extraMealsSaving.value) extraMealsEditor.value = null
}
async function saveExtraMeals() {
  const editor = extraMealsEditor.value
  if (!db || !editor || extraMealsSaving.value) return
  const extraMeals = editor.meals.map(planned => {
    const meal = meals.value.find(item => item.id === planned.mealId)
    return {
      ...planned,
      mealName: meal?.name || planned.mealName,
    }
  })
  extraMealsSaving.value = true
  extraMealsError.value = ''
  try {
    const planRef = doc(db, 'plan', editor.dateKey)
    if (plans.value[editor.dateKey]) {
      await updateDoc(planRef, { extraMeals })
    } else {
      await setDoc(planRef, { date: editor.dateKey, extraMeals }, { merge: true })
    }
    extraMealsEditor.value = null
  } catch (error) {
    extraMealsError.value = 'Unable to save extra meals. Please try again.'
    console.error('Unable to save extra meals:', error)
  } finally {
    extraMealsSaving.value = false
  }
}

function pickStore(ingredient: { storeIds: string[] }, storeId: string) {
  if (!storeId) {
    ingredient.storeIds = []
    closePicker()
    return
  }
  ingredient.storeIds = ingredient.storeIds.includes(storeId)
    ? ingredient.storeIds.filter(id => id !== storeId)
    : [...ingredient.storeIds, storeId]
}
function storeNames(storeIds: string[]): string {
  return stores.value.filter(store => storeIds.includes(store.id)).map(store => store.name).join(', ')
}
function storeSelectionLabel(storeIds: string[]): string {
  const selectedCount = storeIds.length
  if (!selectedCount) return 'Choose stores'
  if (selectedCount === 1) return storeNames(storeIds) || 'Choose stores'
  return `${selectedCount} shops selected`
}
function quantityUnitShort(unit: IngredientQuantityUnit): string {
  return unit === 'unit' ? 'pcs' : 'g'
}
function quantityLabel(quantity: string, unit: IngredientQuantityUnit): string {
  if (!quantity) return ''
  const suffix = unit === 'unit' && Number(quantity) === 1 ? 'pc' : quantityUnitShort(unit)
  return `${quantity} ${suffix}`
}
function ingredientHasNutrition(ingredient: Pick<MealIngredient, 'nutrition'>): boolean {
  return normalizeNutrition(ingredient.nutrition) !== undefined
}
function ingredientHasCompleteNutrition(ingredient: Pick<MealIngredient, 'nutrition'>): boolean {
  const nutrition = normalizeNutrition(ingredient.nutrition)
  return !!nutrition && Object.values(nutrition).every(value => value !== null)
}
function mealHasCompleteNutrition(meal: Pick<Meal, 'ingredients'>): boolean {
  const trackedIngredients = meal.ingredients.filter(ingredient => !ingredient.secondary)
  return trackedIngredients.length > 0 && trackedIngredients.every(ingredientHasCompleteNutrition)
}
function pickQuantityUnit(
  ingredient: Pick<MealIngredient, 'quantityUnit' | 'nutrition' | 'nutritionBasis'>,
  unit: IngredientQuantityUnit,
) {
  ingredient.quantityUnit = unit
  const hasNutritionValues = !!ingredient.nutrition &&
    Object.values(ingredient.nutrition).some(value => typeof value === 'number')
  if (!hasNutritionValues) ingredient.nutritionBasis = unit === 'g' ? '100g' : 'unit'
  closePicker()
}
function setIngredientNutrition(ingredient: MealIngredient & { localId: string }, key: NutrientKey, event: Event) {
  const raw = (event.target as HTMLInputElement).value
  const value = raw.trim() === '' ? null : Number(raw)
  if (value !== null && (!Number.isFinite(value) || value < 0)) return
  ingredient.nutrition = { ...emptyNutrition(), ...(ingredient.nutrition || {}), [key]: value }
}
function formatNutritionValue(value: number | null, unit: string): string {
  if (value === null || !Number.isFinite(value)) return '—'
  const rounded = unit === 'kcal' ? Math.round(value) : Number(value.toFixed(1))
  return `${new Intl.NumberFormat('en-US').format(rounded)} ${unit}`
}
function effectiveNutritionValue(
  ingredient: Pick<MealIngredient, 'quantity' | 'quantityUnit' | 'nutrition' | 'nutritionBasis'>,
  key: NutrientKey,
): number | null {
  const referenceValue = ingredient.nutrition?.[key]
  if (typeof referenceValue !== 'number' || !Number.isFinite(referenceValue)) return null
  const quantityText = ingredient.quantity.trim()
  if (!quantityText) return null
  const quantity = Number(quantityText)
  if (!Number.isFinite(quantity) || quantity < 0) return null
  const basis = ingredient.nutritionBasis || (ingredient.quantityUnit === 'unit' ? 'unit' : '100g')
  if (basis === '100g') {
    if (ingredient.quantityUnit !== 'g') return null
    return referenceValue * quantity / 100
  }
  if (ingredient.quantityUnit !== 'unit') return null
  return referenceValue * quantity
}
function changeIngredientNutritionBasis(ingredient: MealIngredient, event: Event) {
  const basis = (event.target as HTMLSelectElement).value
  if (basis !== '100g' && basis !== 'unit') return
  if (ingredient.nutritionBasis === basis) return
  ingredient.nutritionBasis = basis
  ingredient.nutrition = undefined
}
function scaledNutritionTarget(key: NutrientKey, multiplier: number): NutritionTarget | null {
  const target = dailyNutritionTargets.value?.[key]
  if (!target) return null
  return { min: target.min === null ? null : target.min * multiplier, max: target.max === null ? null : target.max * multiplier, goal: target.goal * multiplier }
}
function nutritionReferenceLabel(key: NutrientKey, multiplier = 1): string {
  const target = scaledNutritionTarget(key, multiplier)
  if (!target) return 'Set profile to calculate'
  const unit = key === 'calories' ? 'kcal' : 'g'
  const amount = (value: number) => key === 'calories'
    ? formatNutritionValue(value, unit)
    : formatNutritionValue(Math.round(value), unit)
  if (key === 'calories') return `Target: ${amount(target.goal)}`
  if (key === 'salt') return `Limit: < ${amount(target.max ?? 0)}`
  if (target.min !== null && target.max !== null) return `Range: ${amount(target.min)}–${amount(target.max)}`
  if (target.min !== null) return `Minimum: ${amount(target.min)}`
  return `Maximum: ${amount(target.max ?? 0)}`
}
function nutritionProgressWidth(key: NutrientKey, value: number | null, multiplier = 1): string {
  const target = scaledNutritionTarget(key, multiplier)
  if (!target || value === null || !Number.isFinite(value) || target.goal <= 0) return '0%'
  return `${Math.min(100, Math.max(0, value / target.goal * 100)).toFixed(1)}%`
}
function nutritionReferenceState(key: NutrientKey, value: number | null, multiplier = 1): string {
  const target = scaledNutritionTarget(key, multiplier)
  if (!target || value === null || !Number.isFinite(value)) return 'no-reference'
  if (value < (target.min ?? -Infinity)) return 'below-target'
  if (value > (target.max ?? Infinity)) return 'above-target'
  return 'on-target'
}

function openMeal(meal?: Meal, readOnly = false) {
  viewing.value = readOnly
  editing.value = meal || null
  form.value = meal ? {
    name: meal.name,
    category: meal.category === 'snack' ? 'snack' : 'main',
    variable: meal.variable,
    ingredients: normalizedIngredients(meal.ingredients).map(ingredient => ({ ...ingredient, localId: crypto.randomUUID() })),
  } : { name: '', category: 'main', variable: false, ingredients: [] }
  addingStoreFor.value = null
  newStoreName.value = ''
  showReusableIngredients.value = false
  reusableIngredientSearch.value = ''
  openPickerKey.value = null
  modal.value = true
}
function viewMeal(meal: Meal) {
  openMeal(meal, true)
}
function viewPlannedMeal(day: Date, type: MealType) {
  const planned = plans.value[dateKey(day)]?.meals?.[type]
  const meal = meals.value.find(item => item.id === planned?.mealId)
  if (meal && planned) viewMeal({ ...meal, ingredients: plannedIngredients(planned, meal) })
}
function openPlannedMealAdjustments(day: Date, type: MealType) {
  const key = dateKey(day)
  const planned = plans.value[key]?.meals?.[type]
  const meal = meals.value.find(item => item.id === planned?.mealId)
  if (!meal || !planned) return
  const baseIngredients = normalizedIngredients(meal.ingredients)
  const currentIngredients = plannedIngredients(planned, meal)
  plannedMealEditor.value = {
    dateKey: key,
    type,
    mealId: meal.id,
    mealName: meal.name,
    ingredients: baseIngredients.map((ingredient, index) => ({
      key: plannedIngredientKey(baseIngredients, index),
      name: ingredient.name,
      quantity: currentIngredients[index]?.quantity ?? ingredient.quantity,
      baseQuantity: ingredient.quantity,
      quantityUnit: ingredient.quantityUnit,
    })),
  }
  plannedMealEditorError.value = ''
}
function adjustPlannedIngredientQuantity(ingredient: PlannedQuantityDraft, direction: -1 | 1) {
  const current = Number(normalizeQuantity(ingredient.quantity, ingredient.quantityUnit) || 0)
  const increment = ingredient.quantityUnit === 'unit' ? 1 : 10
  const next = Math.max(0, current + direction * increment)
  ingredient.quantity = String(Number(next.toFixed(3)))
}
function resetPlannedMealQuantities() {
  plannedMealEditor.value?.ingredients.forEach(ingredient => {
    ingredient.quantity = ingredient.baseQuantity
  })
}
function closePlannedMealEditor() {
  if (!plannedMealSaving.value) plannedMealEditor.value = null
}
async function savePlannedMealAdjustments() {
  const editor = plannedMealEditor.value
  if (!db || !editor || plannedMealSaving.value) return
  const currentPlanned = plans.value[editor.dateKey]?.meals?.[editor.type]
  const meal = meals.value.find(item => item.id === editor.mealId)
  if (!currentPlanned || currentPlanned.mealId !== editor.mealId || !meal) {
    plannedMealEditorError.value = 'This planned meal changed. Close this editor and reopen it.'
    return
  }

  const baseIngredients = normalizedIngredients(meal.ingredients)
  const overrides: Record<string, string> = {}
  editor.ingredients.forEach(draft => {
    const index = baseIngredients.findIndex((ingredient, ingredientIndex) =>
      plannedIngredientKey(baseIngredients, ingredientIndex) === draft.key,
    )
    if (index < 0) return
    const base = baseIngredients[index]
    const quantity = normalizeQuantity(draft.quantity, base.quantityUnit)
    if (quantity !== base.quantity) overrides[draft.key] = quantity
  })

  plannedMealSaving.value = true
  plannedMealEditorError.value = ''
  try {
    await updateDoc(doc(db, 'plan', editor.dateKey), {
      [`meals.${editor.type}`]: { ...currentPlanned, ingredientQuantities: overrides },
    })
    plannedMealEditor.value = null
  } catch (error) {
    plannedMealEditorError.value = 'Unable to save these quantities. Please try again.'
    console.error('Unable to save planned meal quantities:', error)
  } finally {
    plannedMealSaving.value = false
  }
}
function setIngredientSecondary(ingredient: MealIngredient & { localId: string }) {
  if (!ingredient.secondary) return
  ingredient.storeIds = []
  ingredient.nutrition = undefined
  ingredient.nutritionBasis = ingredient.quantityUnit === 'unit' ? 'unit' : '100g'
  if (addingStoreFor.value === ingredient.localId) addingStoreFor.value = null
  if (openPickerKey.value === `store-${ingredient.localId}`) closePicker()
}
function addIngredient() {
  form.value.ingredients.push({
    localId: crypto.randomUUID(),
    name: '',
    quantity: '',
    quantityUnit: 'g',
    storeIds: [],
    secondary: false,
    nutritionBasis: '100g',
  })
}
function reuseExistingIngredient(source: MealIngredient) {
  form.value.ingredients.push({
    localId: crypto.randomUUID(),
    name: source.name,
    quantity: source.quantity,
    quantityUnit: source.quantityUnit,
    storeIds: [...source.storeIds],
    nutritionBasis: source.nutritionBasis || (source.quantityUnit === 'g' ? '100g' : 'unit'),
    ...(source.nutrition ? { nutrition: { ...source.nutrition } } : {}),
  })
}
function removeIngredient(localId: string) {
  form.value.ingredients = form.value.ingredients.filter(ingredient => ingredient.localId !== localId)
  if (addingStoreFor.value === localId) addingStoreFor.value = null
}
async function updateMealVariable(meal: Meal) {
  if (!db) return
  const previousValue = !meal.variable
  try {
    await updateDoc(doc(db, 'meals', meal.id), { variable: meal.variable })
  } catch (error) {
    meal.variable = previousValue
    console.error('Unable to update meal variability:', error)
  }
}

async function saveMeal() {
  if (!db || !form.value.name.trim()) return
  const ingredients = form.value.ingredients
    .filter(ingredient => ingredient.name.trim())
    .map((ingredient) => {
      const nutrition = normalizeNutrition(ingredient.nutrition)
      return {
        name: ingredient.name.trim(),
        quantity: normalizeQuantity(ingredient.quantity, ingredient.quantityUnit),
        quantityUnit: ingredient.quantityUnit,
        storeIds: ingredient.secondary ? [] : [...new Set(ingredient.storeIds)],
        secondary: !!ingredient.secondary,
        nutritionBasis: ingredient.nutritionBasis || (ingredient.quantityUnit === 'g' ? '100g' : 'unit'),
        ...(!ingredient.secondary && nutrition ? { nutrition } : {}),
      }
    })
  const payload = {
    name: form.value.name.trim(),
    category: form.value.category,
    ingredients,
    variable: form.value.variable,
    updatedAt: serverTimestamp(),
  }
  if (editing.value) {
    await updateDoc(doc(db, 'meals', editing.value.id), {
      ...payload,
      description: deleteField(),
      tags: deleteField(),
    })
  } else {
    await setDoc(doc(db, 'meals', crypto.randomUUID()), { ...payload, createdAt: serverTimestamp() })
  }
  modal.value = false
}
async function removeMeal(meal: Meal) {
  if (!db || !confirm('Delete this meal?')) return
  await deleteDoc(doc(db, 'meals', meal.id))
}
async function addStore(localId: string) {
  if (!db || !newStoreName.value.trim()) return
  const id = crypto.randomUUID()
  const name = newStoreName.value.trim()
  await setDoc(doc(db, 'stores', id), { name, createdAt: serverTimestamp() })
  const ingredient = form.value.ingredients.find(item => item.localId === localId)
  if (ingredient) ingredient.storeIds = [...new Set([...ingredient.storeIds, id])]
  newStoreName.value = ''
  addingStoreFor.value = null
}
async function setPlan(date: Date, type: MealType, mealId: string) {
  if (!db) return
  const key = dateKey(date)
  const planRef = doc(db, 'plan', key)
  const chosenMeal = meals.value.find(meal => meal.id === mealId)

  if (chosenMeal) {
    if (chosenMeal.category !== mealCategoryForSlot(type)) return
    const plannedMeal = { mealId: chosenMeal.id, mealName: chosenMeal.name }
    if (plans.value[key]) {
      // Update only this meal slot, avoiding overwriting concurrent changes to other slots.
      await updateDoc(planRef, { [`meals.${type}`]: plannedMeal })
    } else {
      await setDoc(planRef, { date: key, meals: { [type]: plannedMeal } }, { merge: true })
    }
    return
  }

  // Firestore setDoc(..., { merge: true }) does not remove omitted nested map keys.
  // deleteField() explicitly removes the selected meal, including on today's plan.
  if (plans.value[key]?.meals?.[type]) {
    await updateDoc(planRef, { [`meals.${type}`]: deleteField() })
  }
}
function shiftWeek(delta: number) {
  const next = new Date(selectedDate.value)
  next.setDate(next.getDate() + delta * 7)
  if (dateKey(startOfWeek(next)) < planStartWeekKey) return
  selectedDate.value = next
}
const shoppingWeekDays = computed(() => {
  const monday = startOfWeek(today)
  if (shoppingWeekSelection.value === 'next') monday.setDate(monday.getDate() + 7)
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)
    return date
  })
  return days.filter(date => dateKey(date) >= todayKey && dateKey(date) >= planStartKey)
})
function shoppingItemKey(name: string, storeId: string, unit: IngredientQuantityUnit) {
  const baseKey = `${selectedShoppingWeek.value}:${name.trim().toLocaleLowerCase()}:${storeId || 'none'}`
  // Keep legacy gram item keys stable so existing shopping statuses remain intact.
  return unit === 'unit' ? `${baseKey}:unit` : baseKey
}
function combineQuantities(values: string[], unit: IngredientQuantityUnit) {
  const quantities = values.map(value => Number(normalizeQuantity(value, unit))).filter(value => Number.isFinite(value) && value > 0)
  if (!quantities.length) return ''
  const total = quantities.reduce((sum, value) => sum + value, 0)
  return String(Number(total.toFixed(3)))
}
const shoppingItems = computed(() => {
  const aggregate = new Map<string, {
    name: string
    ingredientKey: string
    quantityUnit: IngredientQuantityUnit
    storeIds: Set<string>
    quantities: string[]
    occurrences: number
  }>()

  for (const date of shoppingWeekDays.value) {
    const day = plans.value[dateKey(date)]
    const plannedForDay = [
      ...Object.values(day?.meals || {}).filter((planned): planned is PlannedMeal => !!planned),
      ...(day?.extraMeals || []),
    ]
    for (const planned of plannedForDay) {
      const meal = meals.value.find(item => item.id === planned.mealId)
      if (!meal || meal.variable) continue
      for (const ingredient of plannedIngredients(planned, meal)) {
        if (ingredient.secondary) continue
        const name = ingredient.name.trim()
        if (!name) continue
        const quantityUnit = ingredient.quantityUnit || 'g'
        const ingredientKey = ingredientKeyFor(name)
        const aggregateKey = `${ingredientKey}:${quantityUnit}`
        const existing = aggregate.get(aggregateKey)
        if (existing) {
          existing.occurrences += 1
          ingredient.storeIds.forEach(storeId => existing.storeIds.add(storeId))
          if (ingredient.quantity.trim()) existing.quantities.push(ingredient.quantity.trim())
        } else {
          aggregate.set(aggregateKey, {
            name,
            ingredientKey,
            quantityUnit,
            storeIds: new Set(ingredient.storeIds),
            quantities: ingredient.quantity.trim() ? [ingredient.quantity.trim()] : [],
            occurrences: 1,
          })
        }
      }
    }
  }

  // Combine store choices across all planned occurrences of an ingredient.
  const storesByIngredient = new Map<string, Set<string>>()
  for (const item of aggregate.values()) {
    const ids = storesByIngredient.get(item.ingredientKey) || new Set<string>()
    item.storeIds.forEach(storeId => ids.add(storeId))
    storesByIngredient.set(item.ingredientKey, ids)
  }

  const priorityRank = new Map<string, number>(orderedStores.value.map((store, index) => [store.id, index] as const))
  return [...aggregate.values()].map(item => {
    const allStoreIds = storesByIngredient.get(item.ingredientKey) || item.storeIds
    const availableStores = orderedStores.value.filter(store => allStoreIds.has(store.id))
    const preferredStore = availableStores[0]
    const storeId = preferredStore?.id || ''
    const key = shoppingItemKey(item.name, storeId, item.quantityUnit)
    return {
      ...item,
      storeIds: availableStores.map(store => store.id),
      storeOptions: availableStores,
      storeId,
      storeName: preferredStore?.name || 'No store',
      quantity: combineQuantities(item.quantities, item.quantityUnit),
      key,
      status: shoppingStatuses.value[key] || availableStores
        .map(store => shoppingItemKey(item.name, store.id, item.quantityUnit))
        .map(candidateKey => shoppingStatuses.value[candidateKey])
        .find(Boolean) || 'buy',
    }
  }).sort((a, b) => {
    const rankDifference = (priorityRank.get(a.storeId) ?? Number.MAX_SAFE_INTEGER)
      - (priorityRank.get(b.storeId) ?? Number.MAX_SAFE_INTEGER)
    return rankDifference || a.storeName.localeCompare(b.storeName) || a.name.localeCompare(b.name)
  })
})
const shoppingGroups = computed(() => {
  const groups = new Map<string, typeof shoppingItems.value>()
  for (const item of shoppingItems.value) {
    const group = groups.get(item.storeId) || []
    group.push(item)
    groups.set(item.storeId, group)
  }
  const priorityRank = new Map<string, number>(orderedStores.value.map((store, index) => [store.id, index] as const))
  return [...groups.entries()]
    .sort(([a], [b]) => (priorityRank.get(a) ?? Number.MAX_SAFE_INTEGER) - (priorityRank.get(b) ?? Number.MAX_SAFE_INTEGER))
    .map(([storeId, items]) => ({
      id: storeId,
      name: stores.value.find(store => store.id === storeId)?.name || 'No store',
      items,
    }))
})
const visibleShoppingGroups = computed(() => shoppingGroups.value
  .map(group => ({
    ...group,
    items: group.items.filter(item => !excludeAlreadyAtHome.value || item.status !== 'home'),
  }))
  .filter(group => group.items.length > 0))
async function setShoppingStatus(key: string, status: ShoppingStatus) {
  if (!db) return
  shoppingStatuses.value = { ...shoppingStatuses.value, [key]: status }
  await setDoc(doc(db, 'shoppingLists', 'current'), {
    statuses: shoppingStatuses.value,
    updatedAt: serverTimestamp(),
  }, { merge: true })
}
function openStorePriorityModal() {
  storePriorityDraft.value = orderedStores.value.map(store => store.id)
  storePriorityModal.value = true
}
function moveStorePriority(index: number, delta: number) {
  const target = index + delta
  if (target < 0 || target >= storePriorityDraft.value.length) return
  const next = [...storePriorityDraft.value]
  ;[next[index], next[target]] = [next[target], next[index]]
  storePriorityDraft.value = next
}
async function saveStorePriority() {
  if (!db) return
  const previous = [...storePriorityOrder.value]
  const next = [...new Set(storePriorityDraft.value.filter(id => stores.value.some(store => store.id === id)))]
  // Include any shop added while the modal was open, preserving the existing order.
  stores.value.forEach(store => { if (!next.includes(store.id)) next.push(store.id) })
  storePriorityOrder.value = next
  try {
    await setDoc(doc(db, 'shoppingLists', 'current'), {
      storePriorityOrder: next,
      updatedAt: serverTimestamp(),
    }, { merge: true })
    storePriorityModal.value = false
  } catch (error) {
    storePriorityOrder.value = previous
    console.error('Unable to save global store priority:', error)
  }
}
function ingredientKeyFor(name: string): string {
  // URL encoding keeps the normalized ingredient identity safe for map keys.
  return encodeURIComponent(name.trim().toLocaleLowerCase()).replace(/\./g, '%2E')
}
</script>

<template>
  <div v-if="!firebaseConfigured" class="auth-screen center-state">
    <div class="state-icon"><Sparkles /></div><h1>{{ 'Your personal meal planner' }}</h1><p>{{ 'Configure Firebase to get started.' }}</p><code>cp .env.example .env.local</code>
  </div>
  <div v-else-if="checking" class="auth-screen center-state"><div class="loader" /><p>Loading…</p></div>
  <div v-else-if="!user" class="auth-screen login-state">
    <div class="hero-orbit"><div class="hero-plate"><Utensils :size="34" /></div></div>
    <p class="eyebrow">A MORE MINDFUL ROUTINE</p><h1>{{ 'Your personal meal planner' }}</h1><p class="muted">Plan ahead. Eat well. Find your rhythm.</p>
    <button class="primary-btn google-btn" @click="login"><span class="google-g">G</span>{{ 'Continue with Google' }}</button>
    <p v-if="authError" class="error-text">{{ authError }}</p>
  </div>
  <div v-else-if="!access" class="auth-screen center-state">
    <div class="state-icon"><X /></div><h2>{{ 'This account is not enabled for this app.' }}</h2><p class="muted">Ask the administrator to enable your UID in Firestore.</p>
    <code>{{ user.uid }}</code><button class="text-btn" @click="logout">{{ 'Sign out' }}</button>
  </div>

  <div v-else class="app-shell">
    <header class="app-topbar">
      <div class="header-main-row">
        <div class="brand top-brand"><div class="brand-mark"><Utensils :size="18" /></div><span class="brand-copy"><span class="brand-name">diet<span class="brand-dot">.</span></span><span class="brand-version">v{{ appVersion }}</span></span></div>
        <div class="header-date">{{ fullDate(new Date()) }}</div>
        <div class="top-actions">
          <button class="icon-btn" @click="theme = theme === 'dark' ? 'light' : 'dark'" :title="theme === 'dark' ? 'Light mode' : 'Dark mode'"><Sun v-if="theme === 'dark'" /><Moon v-else /></button>
          <button class="icon-btn" @click="logout" :title="'Sign out'"><LogOut /></button>
        </div>
      </div>
      <nav class="top-nav" aria-label="Main navigation">
        <button v-for="tab in ['home', 'meals', 'shopping', 'insights'] as const" :key="tab" :class="['top-nav-item', { active: activeTab === tab }]" @click="activeTab = tab">
          <House v-if="tab === 'home'" /><ChefHat v-else-if="tab === 'meals'" /><ShoppingBasket v-else-if="tab === 'shopping'" /><ChartPie v-else />
          <span>{{ tabLabels[tab] }}</span>
        </button>
      </nav>
    </header>

    <main class="main-content">
      <section v-if="activeTab === 'home'" class="page plan-page">
        <div class="page-heading compact plan-heading section-heading">
          <h1>{{ 'Home' }}</h1>
          <div class="plan-toolbar">
            <div class="mobile-plan-view-toolbar" role="group" aria-label="Weekly view">
              <button type="button" class="mobile-plan-view-button" :class="{ active: mobilePlanView === 'inline' }" :aria-pressed="mobilePlanView === 'inline'" title="Inline view" aria-label="Inline view" @click="mobilePlanView = 'inline'"><List :size="16" /></button>
              <button type="button" class="mobile-plan-view-button" :class="{ active: mobilePlanView === 'grid' }" :aria-pressed="mobilePlanView === 'grid'" title="Grid view" aria-label="Grid view" @click="mobilePlanView = 'grid'"><LayoutGrid :size="16" /></button>
            </div>
            <button class="icon-btn plan-arrow" :title="'Previous week'" :disabled="!canGoToPreviousWeek" @click="shiftWeek(-1)"><ChevronLeft /></button>
            <div class="week-range-display" aria-live="polite">{{ selectedWeekRange }}</div>
            <button class="icon-btn plan-arrow" :title="'Next week'" @click="shiftWeek(1)"><ChevronRight /></button>
          </div>
        </div>

        <div class="plan-day-list" :class="{ 'plan-day-list-grid': mobilePlanView === 'grid' }">

          <article v-for="day in weekDays" :key="dateKey(day)" :data-day-key="dateKey(day)" class="plan-day-row" :class="{ 'plan-day-row-today': dateKey(day) === todayKey, 'plan-day-row-focused': dateKey(day) === currentKey }">
            <header class="plan-day-heading">
              <div>
                <span class="day-weekday">{{ new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(day) }}</span>
                <h2>{{ monthDay(day) }}</h2>
              </div>
              <div class="plan-day-heading-actions">
                <button v-if="mobilePlanView === 'inline'" type="button" class="secondary-btn small-btn day-extra-meals-trigger" @click="openExtraMealsEditor(day)">
                  <Plus :size="14" />
                  <span>{{ 'Extra meals' }}</span>
                  <span class="day-extra-meals-count">{{ plans[dateKey(day)]?.extraMeals?.length || 0 }}</span>
                </button>
                <span v-if="dateKey(day) === todayKey" class="today-marker">{{ 'Today' }}</span>
              </div>
            </header>
            <div class="plan-day-meals">
              <div v-for="(type, index) in mealTypes" :key="type" class="plan-meal-slot">
                <div class="plan-meal-meta">
                  <span class="day-meal-type">{{ mealTypeLabels[type] }}</span>
                  <span class="day-meal-time">{{ mealTimes[index] }}</span>
                </div>
                <div class="meal-picker-actions day-meal-picker-actions">
                  <div class="custom-select-wrap day-meal-select" @click.stop>
                    <button class="custom-select-trigger" :aria-expanded="openPickerKey === `plan-${dateKey(day)}-${type}`" @click="togglePicker(`plan-${dateKey(day)}-${type}`, $event)">
                      <span>{{ plannedMealName(dateKey(day), type) || '-' }}</span><ChevronRight class="select-chevron" :size="15" />
                    </button>
                    <Teleport to="body">
                      <div v-if="openPickerKey === `plan-${dateKey(day)}-${type}`" class="custom-select-menu dropdown-menu-portal" :style="dropdownStyle" @click.stop>
                        <button v-for="meal in mealsForPlanSlot(type)" :key="meal.id" class="custom-select-option" :class="{ selected: plans[dateKey(day)]?.meals[type]?.mealId === meal.id }" @click="pickPlanMeal(day, type, meal.id)">{{ meal.name }}</button>
                        <div v-if="!mealsForPlanSlot(type).length" class="custom-select-empty">No {{ mealCategoryForSlot(type) === 'snack' ? 'snack' : 'main dish' }} dishes available. Add one in Meals.</div>
                      </div>
                    </Teleport>
                  </div>
                  <div v-if="plannedMeal(dateKey(day), type)" class="day-meal-actions">
                    <button
                      type="button"
                      v-if="mobilePlanView !== 'grid'"
                      class="icon-btn day-meal-adjust-btn"
                      :class="{ 'has-adjustments': Object.keys(plans[dateKey(day)]?.meals[type]?.ingredientQuantities || {}).length > 0 }"
                      :title="'Adjust quantities for this occurrence'"
                      :aria-label="'Adjust quantities for this occurrence'"
                      :disabled="!plannedMeal(dateKey(day), type)?.ingredients.length"
                      @click="openPlannedMealAdjustments(day, type)"
                    ><Pencil :size="14" /></button>
                    <template v-if="mobilePlanView !== 'grid'">
                      <button type="button" class="icon-btn day-meal-view-btn" :title="'View meal'" :aria-label="'View meal'" @click="viewPlannedMeal(day, type)"><Eye :size="15" /></button>
                      <button type="button" class="icon-btn clear-meal-btn" :title="'Clear meal'" :aria-label="'Clear meal'" @click="clearPlanMeal(day, type)"><X :size="15" /></button>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>


      <section v-else-if="activeTab === 'meals'" class="page">
        <div class="page-heading compact section-heading meals-page-heading">
          <h1>{{ 'Meals' }}</h1>
          <div class="meals-heading-actions">
            <label class="meals-filter-toggle">
              <input v-model="excludeVariableMeals" type="checkbox" />
              <span class="meals-filter-switch" aria-hidden="true"><span></span></span>
              <span>{{ 'Exclude variable meals' }}</span>
            </label>
            <div class="search-box meals-search-box"><Search :size="17" /><input v-model="search" :placeholder="'Search meals…'" /></div>
            <button class="primary-btn" @click="openMeal()"><Plus :size="17" />{{ 'Add meal' }}</button>
          </div>
        </div>
        <div v-if="sortedMeals.length" class="meals-list">
          <article v-for="(meal, index) in sortedMeals" :key="meal.id" class="meal-row">
            <div class="meal-row-number">{{ String(index + 1).padStart(2, '0') }}</div>
            <div class="meal-row-main">
              <h3 class="meal-title" :class="{ 'meal-title-warning': !mealHasCompleteNutrition(meal) }">
                {{ meal.name }}
                <span class="meal-category-tag" :class="meal.category === 'snack' ? 'meal-category-tag-snack' : 'meal-category-tag-main'">{{ meal.category === 'snack' ? 'Snack' : 'Main dish' }}</span>
                <span v-if="mealHasCompleteNutrition(meal)" class="meal-nutrition-indicator" :title="'All nutrition values are present.'" :aria-label="'All nutrition values are present.'" role="img">
                  <Check :size="15" />
                </span>
              </h3>
              <div v-if="meal.ingredients.length" class="ingredient-preview">
                <span v-for="ingredient in meal.ingredients" :key="`${ingredient.name}-${ingredient.storeIds.join(',')}`" class="ingredient-chip">
                  {{ ingredient.name }}<small v-if="ingredient.quantity">{{ quantityLabel(ingredient.quantity, ingredient.quantityUnit) }}</small><small v-if="ingredient.storeIds.length">· {{ storeNames(ingredient.storeIds) }}</small>
                </span>
              </div>
            </div>
            <div class="meal-controls">
              <div class="frequency">
                <label class="meal-variable-toggle">
                  <input v-model="meal.variable" type="checkbox" :aria-label="'Variable'" @change="updateMealVariable(meal)" />
                  <span class="meal-variable-switch" aria-hidden="true"><span></span></span>
                  <span>{{ 'Variable' }}</span>
                </label>
                <div class="frequency-metric">
                  <div class="frequency-label">{{ 'This week' }}</div>
                  <strong :class="frequencyTone(thisWeekFrequencyFor(meal.id))">{{ thisWeekFrequencyFor(meal.id) }}</strong>
                </div>
                <div class="frequency-metric">
                  <div class="frequency-label">{{ 'Average per week' }}</div>
                  <strong :class="frequencyTone(averageFrequencyFor(meal.id))">{{ averageFrequencyFor(meal.id) }}</strong>
                </div>
              </div>
              <div class="row-actions">
                <button type="button" class="icon-btn meal-action-btn meal-action-view" :title="'View meal'" :aria-label="'View meal'" @click="viewMeal(meal)"><Eye /></button>
                <button type="button" class="icon-btn meal-action-btn meal-action-edit" :title="'Edit meal'" :aria-label="'Edit meal'" @click="openMeal(meal)"><Pencil /></button>
                <button type="button" class="icon-btn meal-action-btn meal-action-delete" :title="'Delete'" :aria-label="'Delete'" @click="removeMeal(meal)"><Trash2 /></button>
              </div>
            </div>
          </article>
        </div>
        <div v-else class="empty-collection"><div class="state-icon"><ChefHat /></div><h3>{{ 'No meals yet. Add your first dish.' }}</h3><button class="text-btn" @click="openMeal()">{{ 'Add meal' }} +</button></div>
      </section>

      <section v-else-if="activeTab === 'insights'" class="page insights-page">
        <div class="page-heading compact section-heading insights-heading">
          <div>
            <h1>{{ 'Insights' }}</h1>
            <p class="insights-intro">{{ 'Daily and weekly nutrition compared with estimated reference values.' }}</p>
          </div>
          <div class="insights-heading-actions">
            <button type="button" class="secondary-btn small-btn" @click="showNutritionProfile = !showNutritionProfile">
              <SlidersHorizontal :size="15" />
              {{ showNutritionProfile ? 'Close profile' : (isNutritionProfileComplete ? 'Edit reference profile' : 'Set reference profile') }}
            </button>
          </div>
        </div>
        <section v-if="showNutritionProfile" class="nutrition-profile-panel">
          <form class="nutrition-profile-form" @submit.prevent="saveNutritionProfile">
            <div class="nutrition-profile-grid">
              <label>Weight (kg)
                <input v-model.number="nutritionProfile.weightKg" type="number" min="20" max="300" step="0.1" required />
              </label>
              <label>Height (cm)
                <input v-model.number="nutritionProfile.heightCm" type="number" min="120" max="230" step="0.1" required />
              </label>
              <label>Age
                <input v-model.number="nutritionProfile.age" type="number" min="19" max="78" step="1" required placeholder="Years" />
              </label>
              <label>Sex used in the estimate
                <select v-model="nutritionProfile.sex" required>
                  <option value="" disabled>Select</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                </select>
              </label>
              <label>Activity level
                <select v-model="nutritionProfile.activityLevel">
                  <option value="sedentary">Sedentary · little or no exercise</option>
                  <option value="light">Light · 1–3 days/week</option>
                  <option value="moderate">Moderate · 3–5 days/week</option>
                  <option value="high">High · 6–7 days/week</option>
                </select>
              </label>
            </div>
            <div class="nutrition-profile-footer">
              <p class="nutrition-profile-note">Calories use the Mifflin–St Jeor estimate and an activity factor. Nutrient references follow EFSA adult reference ranges and WHO salt guidance.</p>
              <div class="nutrition-profile-actions">
                <span role="status">{{ nutritionProfileMessage }}</span>
                <button class="primary-btn small-btn" type="submit" :disabled="!isNutritionProfileComplete || nutritionProfileSaving">
                  {{ nutritionProfileSaving ? 'Saving…' : 'Save profile' }}
                </button>
              </div>
            </div>
          </form>
        </section>
        <section class="insights-section">
          <div class="insights-section-heading insights-week-heading">
            <h2>{{ 'Weekly nutrition' }}</h2>
            <div class="plan-toolbar insights-week-toolbar">
              <button class="icon-btn plan-arrow" title="Previous week" aria-label="Previous week" :disabled="!canGoToPreviousWeek" @click="shiftWeek(-1)"><ChevronLeft /></button>
              <div class="week-range-display" aria-live="polite">{{ selectedWeekRange }}</div>
              <button class="icon-btn plan-arrow" title="Next week" aria-label="Next week" @click="shiftWeek(1)"><ChevronRight /></button>
            </div>
          </div>
          <div class="insights-summary-grid">
            <article v-for="metric in nutrientMetrics" :key="metric.key" class="insight-metric-card" :class="nutritionReferenceState(metric.key, insightWeekNutrition[metric.key].value, 7)">
              <span>{{ metric.label }}</span>
              <strong>{{ formatNutritionValue(insightWeekNutrition[metric.key].value, metric.unit) }}</strong>
              <small>{{ nutritionReferenceLabel(metric.key, 7) }}</small>
              <div class="insight-progress" :class="nutritionReferenceState(metric.key, insightWeekNutrition[metric.key].value, 7)" aria-hidden="true">
                <span :style="{ width: nutritionProgressWidth(metric.key, insightWeekNutrition[metric.key].value, 7) }"></span>
              </div>
            </article>
          </div>
        </section>
        <section class="insights-section">
          <div class="insights-section-heading"><h2>{{ 'Daily and meal breakdown' }}</h2><span>{{ 'Values include recipe quantities and one-off adjustments made in Home.' }}</span></div>
          <div class="insights-days">
            <article v-for="day in insightDays" :key="day.key" class="insight-day-card">
              <header class="insight-day-heading">
                <div><span>{{ new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(day.date) }}</span><h3>{{ monthDay(day.date) }}</h3></div>
              </header>
              <div class="insight-daily-reference-grid">
                <article v-for="metric in nutrientMetrics" :key="metric.key" class="insight-daily-reference-item" :class="nutritionReferenceState(metric.key, day.nutrition[metric.key].value)">
                  <small>{{ metric.shortLabel }}</small>
                  <strong>{{ formatNutritionValue(day.nutrition[metric.key].value, metric.unit) }}</strong>
                  <span>{{ nutritionReferenceLabel(metric.key) }}</span>
                  <div class="insight-progress" :class="nutritionReferenceState(metric.key, day.nutrition[metric.key].value)" aria-hidden="true">
                    <span :style="{ width: nutritionProgressWidth(metric.key, day.nutrition[metric.key].value) }"></span>
                  </div>
                </article>
              </div>
              <div v-if="day.meals.length" class="insight-day-meals">
                <article v-for="meal in day.meals" :key="meal.key" class="insight-meal-row">
                  <div class="insight-meal-title"><span>{{ meal.label }}</span><strong>{{ meal.name }}</strong></div>
                  <div class="insight-nutrient-values">
                    <span v-for="metric in nutrientMetrics" :key="metric.key">
                      <small>{{ metric.shortLabel }}</small>
                      <strong>{{ formatNutritionValue(meal.nutrition[metric.key].value, metric.unit) }}</strong>
                    </span>
                  </div>
                </article>
              </div>
              <p v-else class="insight-empty-day">{{ 'No meals planned for this day.' }}</p>
            </article>
          </div>
        </section>
      </section>
      <section v-else class="page shopping-page">
        <div class="page-heading compact section-heading shopping-page-heading">
          <h1>{{ 'Shopping' }}</h1>
          <div class="shopping-heading-actions">
            <label class="shopping-filter-toggle">
              <input v-model="excludeAlreadyAtHome" type="checkbox" />
              <span class="shopping-filter-switch" aria-hidden="true"><span></span></span>
              <span class="shopping-filter-label">{{ 'Exclude already at home' }}</span>
            </label>
            <div class="shopping-week-actions">
              <div class="custom-select-wrap shopping-week-selector" @click.stop>
                <button class="custom-select-trigger" :aria-expanded="openPickerKey === 'shopping-week'" @click="togglePicker('shopping-week', $event)">
                  <span>{{ shoppingWeekSelection === 'this' ? 'This week' : 'Next week' }}</span><ChevronRight class="select-chevron" :size="15" />
                </button>
                <Teleport to="body">
                  <div v-if="openPickerKey === 'shopping-week'" class="custom-select-menu dropdown-menu-portal" :style="dropdownStyle" @click.stop>
                    <button class="custom-select-option" :class="{ selected: shoppingWeekSelection === 'this' }" @click="selectShoppingWeek('this')">{{ 'This week' }}</button>
                    <button class="custom-select-option" :class="{ selected: shoppingWeekSelection === 'next' }" @click="selectShoppingWeek('next')">{{ 'Next week' }}</button>
                  </div>
                </Teleport>
              </div>
              <button class="secondary-btn store-priority-trigger" type="button" title="Store priorities" aria-label="Store priorities" @click="openStorePriorityModal"><SlidersHorizontal :size="16" /></button>
            </div>
          </div>
        </div>
        <div v-if="visibleShoppingGroups.length" class="shopping-groups">
          <section v-for="group in visibleShoppingGroups" :key="group.id || 'no-store'" class="shopping-store-group">
            <header class="shopping-store-heading"><StoreIcon :size="17" /><h2>{{ group.name }}</h2><span>{{ group.items.length }}</span></header>
            <article v-for="item in group.items" :key="item.key" class="shopping-item-row">
              <div class="shopping-item-info"><h3>{{ item.name }}</h3><p><span v-if="item.quantity">{{ quantityLabel(item.quantity, item.quantityUnit) }}</span><span v-if="!item.quantity && item.occurrences > 1">{{ item.occurrences }}×</span></p></div>
              <div class="shopping-status-control" role="group" :aria-label="item.name">
                <button :class="{ selected: item.status === 'home' }" @click="setShoppingStatus(item.key, 'home')"><House :size="14" /><span>{{ 'Already at home' }}</span></button>
                <button :class="{ selected: item.status === 'bought' }" @click="setShoppingStatus(item.key, 'bought')"><Check :size="14" /><span>{{ 'Bought' }}</span></button>
                <button :class="{ selected: item.status === 'buy' }" @click="setShoppingStatus(item.key, 'buy')"><ShoppingCart :size="14" /><span>{{ 'To buy' }}</span></button>
              </div>
            </article>
          </section>
        </div>
        <div v-else class="empty-collection">
          <ShoppingBasket :size="30" />
          <h3>{{ shoppingItems.length && excludeAlreadyAtHome ? 'Everything is already at home' : 'Nothing to buy yet' }}</h3>
          <p class="muted">{{ shoppingItems.length && excludeAlreadyAtHome ? 'Turn off the filter to see all planned ingredients.' : 'Add ingredients to meals and schedule them this week.' }}</p>
        </div>
      </section>
    </main>

    <div v-if="extraMealsEditor" class="modal-backdrop extra-meals-modal-backdrop" @click.self="closeExtraMealsEditor">
      <section class="meal-modal extra-meals-modal" role="dialog" aria-modal="true" :aria-label="'Manage extra meals'">
        <div class="modal-header">
          <div>
            <p class="eyebrow">HOME · {{ fullDate(dateFromKey(extraMealsEditor.dateKey)) }}</p>
            <h2>{{ 'Extra meals' }}</h2>
            <p class="extra-meals-modal-description">Add additional dishes to this day without replacing breakfast, lunch, snack or dinner.</p>
          </div>
          <button type="button" class="icon-btn" :aria-label="'Close'" :disabled="extraMealsSaving" @click="closeExtraMealsEditor"><X /></button>
        </div>
        <section class="extra-meals-current">
          <div class="extra-meals-section-heading">
            <h3>{{ 'Added to this day' }}</h3>
            <span>{{ extraMealsEditor.meals.length }}</span>
          </div>
          <div v-if="extraMealsEditor.meals.length" class="extra-meals-list">
            <article v-for="planned in extraMealsEditor.meals" :key="planned.id" class="extra-meal-row">
              <div class="extra-meal-info">
                <strong>{{ planned.mealName }}</strong>
                <small>{{ extraMealCategoryLabel(planned) }}</small>
              </div>
              <button type="button" class="icon-btn extra-meal-remove-btn" :aria-label="'Remove ' + planned.mealName" :title="'Remove'" :disabled="extraMealsSaving" @click="removeExtraMealFromDay(planned.id)"><Trash2 :size="15" /></button>
            </article>
          </div>
          <p v-else class="extra-meals-empty">No extra meals added for this day yet.</p>
        </section>
        <div class="extra-meal-add-row">
          <div class="form-field">
            {{ 'Choose a dish from Meals' }}
            <div class="custom-select-wrap extra-meal-select" @click.stop>
              <button
                type="button"
                class="custom-select-trigger"
                :aria-label="'Choose a dish from Meals'"
                :aria-expanded="openPickerKey === 'extra-meal-picker'"
                :disabled="extraMealsSaving || !meals.length"
                @click="togglePicker('extra-meal-picker', $event)"
              >
                <span>{{ meals.find(meal => meal.id === extraMealSelection)?.name || 'Select a dish' }}</span>
                <ChevronRight class="select-chevron" :size="15" />
              </button>
              <Teleport to="body">
                <div v-if="openPickerKey === 'extra-meal-picker'" class="custom-select-menu dropdown-menu-portal" :style="dropdownStyle" @click.stop>
                  <button
                    v-for="meal in meals"
                    :key="meal.id"
                    type="button"
                    class="custom-select-option"
                    :class="{ selected: extraMealSelection === meal.id }"
                    @click="selectExtraMeal(meal.id)"
                  >{{ meal.name }} · {{ meal.category === 'snack' ? 'Snack' : 'Main dish' }}</button>
                </div>
              </Teleport>
            </div>
          </div>
          <button type="button" class="secondary-btn extra-meal-add-btn" :disabled="!extraMealSelection || extraMealsSaving" @click="addExtraMealToDay"><Plus :size="15" />{{ 'Add meal' }}</button>
        </div>
        <p v-if="!meals.length" class="extra-meals-empty">Add dishes in Meals before creating extra meals.</p>
        <p v-if="extraMealsError" class="planned-meal-adjustment-error" role="alert">{{ extraMealsError }}</p>
        <div class="modal-actions">
          <button type="button" class="secondary-btn" :disabled="extraMealsSaving" @click="closeExtraMealsEditor">{{ 'Cancel' }}</button>
          <button type="button" class="primary-btn" :disabled="extraMealsSaving" @click="saveExtraMeals">{{ extraMealsSaving ? 'Saving…' : 'Save extra meals' }}</button>
        </div>
      </section>
    </div>

    <div v-if="plannedMealEditor" class="modal-backdrop planned-meal-adjustment-backdrop" @click.self="closePlannedMealEditor">
      <section class="meal-modal planned-meal-adjustment-modal" role="dialog" aria-modal="true" :aria-label="'Adjust quantities for this meal'">
        <div class="modal-header">
          <div>
            <p class="eyebrow">HOME · {{ mealTypeLabels[plannedMealEditor.type] }}</p>
            <h2>{{ plannedMealEditor.mealName }}</h2>
            <p class="planned-meal-adjustment-intro">Adjust each ingredient for this planned meal only. The saved recipe in Meals will not change.</p>
          </div>
          <button type="button" class="icon-btn" :aria-label="'Close'" :disabled="plannedMealSaving" @click="closePlannedMealEditor"><X /></button>
        </div>
        <form @submit.prevent="savePlannedMealAdjustments">
          <div v-if="plannedMealEditor.ingredients.length" class="planned-ingredient-adjustments">
            <article v-for="ingredient in plannedMealEditor.ingredients" :key="ingredient.key" class="planned-ingredient-adjustment">
              <div class="planned-ingredient-label">
                <strong>{{ ingredient.name }}</strong>
                <small>{{ ingredient.quantityUnit === 'unit' ? 'Pieces · ±1' : 'Grams · ±10' }}</small>
              </div>
              <div class="planned-quantity-control">
                <button type="button" :aria-label="'Decrease ' + ingredient.name" :disabled="Number(ingredient.quantity) <= 0 || !ingredient.quantity" @click="adjustPlannedIngredientQuantity(ingredient, -1)">−</button>
                <input
                  v-model="ingredient.quantity"
                  type="number"
                  min="0"
                  :step="ingredient.quantityUnit === 'unit' && Number.isInteger(Number(ingredient.baseQuantity)) ? 1 : 'any'"
                  :inputmode="ingredient.quantityUnit === 'unit' ? 'numeric' : 'decimal'"
                  :aria-label="ingredient.name + ' quantity'"
                />
                <button type="button" :aria-label="'Increase ' + ingredient.name" @click="adjustPlannedIngredientQuantity(ingredient, 1)">+</button>
              </div>
            </article>
          </div>
          <p v-else class="empty-form-hint">This meal has no ingredients to adjust.</p>
          <p class="planned-meal-adjustment-note">Changes are stored on this date and meal slot, and are included in Insights and Shopping. They are never written to the Meals recipe.</p>
          <div class="planned-adjustment-footer">
            <button v-if="plannedMealDraftChanged" type="button" class="secondary-btn small-btn" :disabled="plannedMealSaving" @click="resetPlannedMealQuantities">Restore recipe quantities</button>
            <span v-if="plannedMealEditorError" class="planned-meal-adjustment-error" role="alert">{{ plannedMealEditorError }}</span>
            <div class="modal-actions">
              <button type="button" class="secondary-btn" :disabled="plannedMealSaving" @click="closePlannedMealEditor">{{ 'Cancel' }}</button>
              <button type="submit" class="primary-btn" :disabled="plannedMealSaving || !plannedMealEditor.ingredients.length">{{ plannedMealSaving ? 'Saving…' : 'Save for this occurrence' }}</button>
            </div>
          </div>
        </form>
      </section>
    </div>

    <div v-if="storePriorityModal" class="modal-backdrop" @click.self="storePriorityModal = false">
      <section class="meal-modal store-priority-modal">
        <div class="modal-header">
          <div><p class="eyebrow">{{ 'Shopping' }}</p><h2>{{ 'Store priorities' }}</h2><p class="modal-description">{{ 'Set one global order for your shops. Items available in multiple shops will be assigned to the highest-priority shop available.' }}</p></div>
          <button class="icon-btn" :aria-label="'Close'" @click="storePriorityModal = false"><X /></button>
        </div>
        <div v-if="priorityModalStores.length" class="store-priority-list">
          <p class="priority-order-hint">{{ 'Move shops up or down. Shops higher in the list are preferred whenever an ingredient is available in more than one place.' }}</p>
          <article v-for="(store, index) in priorityModalStores" :key="store.id" class="store-priority-row">
            <span class="priority-position">{{ String(index + 1).padStart(2, '0') }}</span>
            <div class="store-priority-item-info">
              <h3>{{ store.name }}</h3>
              <p>{{ index === 0 ? 'First choice' : `Priority #${index + 1}` }}</p>
            </div>
            <div class="priority-reorder-actions">
              <button type="button" class="icon-btn priority-move-btn" :disabled="index === 0" :aria-label="'Move shop up'" :title="'Move shop up'" @click="moveStorePriority(index, -1)"><ChevronUp :size="16" /></button>
              <button type="button" class="icon-btn priority-move-btn" :disabled="index === priorityModalStores.length - 1" :aria-label="'Move shop down'" :title="'Move shop down'" @click="moveStorePriority(index, 1)"><ChevronDown :size="16" /></button>
            </div>
          </article>
        </div>
        <div v-else class="empty-priority-state">
          <StoreIcon :size="26" />
          <h3>{{ 'No shops yet. Add the places where you shop.' }}</h3>
          <p>{{ 'Add shops from the ingredient editor. Their global priority can be set here.' }}</p>
        </div>
        <div class="modal-actions">
          <button type="button" class="secondary-btn" @click="storePriorityModal = false">{{ 'Cancel' }}</button>
          <button type="button" class="primary-btn" :disabled="!priorityModalStores.length" @click="saveStorePriority">{{ 'Save' }}</button>
        </div>
      </section>
    </div>

    <div v-if="modal" class="modal-backdrop" @click.self="modal = false">
      <section class="meal-modal" :class="{ 'meal-view-modal': viewing }">
        <div class="modal-header"><div><p class="eyebrow">MEAL LIBRARY</p><h2>{{ viewing ? form.name : (editing ? 'Edit meal' : 'Add meal') }}</h2></div><button class="icon-btn" :aria-label="'Close'" @click="modal = false"><X /></button></div>
        <form @submit.prevent="saveMeal">
          <div v-if="viewing" class="meal-view-content">
            <div class="ingredients-editor-heading meal-view-section-heading"><h3>{{ 'Ingredients' }}</h3></div>
            <p v-if="!form.ingredients.length" class="empty-form-hint">{{ 'No ingredients added yet.' }}</p>
            <article
              v-for="ingredient in form.ingredients"
              :key="ingredient.localId"
              class="meal-view-ingredient"
              :class="ingredientHasNutrition(ingredient) ? 'has-nutrition' : 'missing-nutrition'"
            >
              <div class="meal-view-ingredient-heading">
                <h3>{{ ingredient.name }}</h3>
                <span v-if="ingredient.secondary" class="secondary-ingredient-tag">Secondary</span>
                <span v-if="ingredient.quantity" class="meal-view-quantity">{{ quantityLabel(ingredient.quantity, ingredient.quantityUnit) }}</span>
              </div>
              <div v-if="!ingredient.secondary" class="meal-view-nutrition">
                <div class="meal-view-nutrition-basis">{{ 'Nutrition values (' + (ingredient.nutritionBasis === 'unit' ? 'per unit' : 'per 100g') + ')' }}</div>
                <div v-if="ingredientHasNutrition(ingredient)" class="meal-view-nutrition-values">
                  <span v-for="metric in nutrientMetrics" :key="metric.key">
                    <small>{{ metric.shortLabel }}</small>
                    <strong>{{ formatNutritionValue(effectiveNutritionValue(ingredient, metric.key), metric.unit) }}</strong>
                    <small class="meal-view-reference-value">({{ formatNutritionValue(ingredient.nutrition?.[metric.key] ?? null, metric.unit) }} / {{ ingredient.nutritionBasis === 'unit' ? 'unit' : '100g' }})</small>
                  </span>
                </div>
                <p v-else class="meal-view-no-nutrition">{{ 'Not enough data' }}</p>
              </div>
            </article>
          </div>
          <fieldset v-else class="meal-editor-fieldset">
          <label class="form-field meal-name-field">{{ 'Meal name' }}<input v-model="form.name" required maxlength="90" autofocus /></label>
          <div class="form-field meal-category-field">
            <span>{{ 'Dish type' }}</span>
            <div class="meal-category-toggle" role="group" aria-label="Dish type">
              <button
                type="button"
                :class="{ active: form.category === 'main' }"
                :aria-pressed="form.category === 'main'"
                @click="form.category = 'main'"
              >{{ 'Main dish' }}</button>
              <button
                type="button"
                :class="{ active: form.category === 'snack' }"
                :aria-pressed="form.category === 'snack'"
                @click="form.category = 'snack'"
              >{{ 'Snack' }}</button>
            </div>
          </div>
          <div class="ingredients-editor" :class="{ 'ingredients-editor-create': !editing }">
            <div class="ingredients-editor-heading">
              <h3>{{ 'Ingredients' }}</h3>
              <div class="ingredients-heading-actions">
                <button
                  v-if="!viewing"
                  type="button"
                  class="secondary-btn small-btn"
                  :aria-expanded="showReusableIngredients"
                  @click="showReusableIngredients = !showReusableIngredients; if (!showReusableIngredients) reusableIngredientSearch = ''"
                >Reuse existing</button>
                <button v-if="!viewing" type="button" class="secondary-btn small-btn" @click="addIngredient"><Plus :size="15" />{{ 'Add ingredient' }}</button>
              </div>
            </div>
            <div v-if="!viewing && showReusableIngredients" class="reusable-ingredients-panel">
              <label class="form-field reusable-ingredients-search">
                Search saved ingredients
                <input v-model="reusableIngredientSearch" type="search" placeholder="Ingredient name…" />
              </label>
              <div v-if="reusableIngredients.length" class="reusable-ingredients-list">
                <article v-for="ingredient in reusableIngredients" :key="ingredient.key" class="reusable-ingredient-option">
                  <div class="reusable-ingredient-info">
                    <div class="reusable-ingredient-heading">
                      <strong>{{ ingredient.name }}</strong>
                      <span>{{ quantityLabel(ingredient.quantity, ingredient.quantityUnit) || 'No quantity saved' }}</span>
                    </div>
                    <p class="reusable-ingredient-sources">From {{ ingredient.sourceMeals.join(', ') }}</p>
                    <div v-if="ingredientHasNutrition(ingredient)" class="reusable-ingredient-nutrition">
                      <small>{{ ingredient.nutritionBasis === 'unit' ? 'Per unit' : 'Per 100 g' }}</small>
                      <template v-for="metric in nutrientMetrics" :key="metric.key">
                        <span v-if="typeof ingredient.nutrition?.[metric.key] === 'number'">{{ metric.shortLabel }} {{ formatNutritionValue(ingredient.nutrition?.[metric.key] ?? null, metric.unit) }}</span>
                      </template>
                    </div>
                    <small v-else class="reusable-ingredient-missing-nutrition">Nutrition values not saved</small>
                  </div>
                  <button type="button" class="secondary-btn small-btn reusable-ingredient-add" @click="reuseExistingIngredient(ingredient)">Add</button>
                </article>
              </div>
              <p v-else class="empty-form-hint">No saved ingredients match this search.</p>
            </div>
            <p v-if="!form.ingredients.length" class="empty-form-hint">{{ 'No ingredients added yet.' }}</p>
            <div v-for="ingredient in form.ingredients" :key="ingredient.localId" class="ingredient-editor-row">
              <div class="ingredient-editor-fields">
                <label class="form-field ingredient-name-field">{{ 'Ingredient' }}<input v-model="ingredient.name" required :placeholder="'Ingredient'" /></label>
                <div class="form-field ingredient-quantity-field">
                  <span>{{ 'Quantity' }}</span>
                  <span class="quantity-input-wrap" @click.stop>
                    <input :value="ingredient.quantity" :aria-label="'Quantity'" type="number" min="0" :step="ingredient.quantityUnit === 'unit' ? 1 : 'any'" :inputmode="ingredient.quantityUnit === 'unit' ? 'numeric' : 'decimal'" :placeholder="ingredient.quantityUnit === 'unit' ? '1' : '200'" @input="ingredient.quantity = ($event.target as HTMLInputElement).value" />
                    <button type="button" class="quantity-unit quantity-unit-select" :aria-expanded="openPickerKey === `quantity-${ingredient.localId}`" @click="togglePicker(`quantity-${ingredient.localId}`, $event)">{{ quantityUnitShort(ingredient.quantityUnit) }}<ChevronRight :size=12 /></button>
                    <Teleport to="body">
                      <div v-if="openPickerKey === `quantity-${ingredient.localId}`" class="quantity-unit-menu dropdown-menu-portal" :style="dropdownStyle" @click.stop>
                        <button type="button" class="quantity-unit-option" :class="{ selected: ingredient.quantityUnit === 'g' }" @click="pickQuantityUnit(ingredient, 'g')"><span class="quantity-option-symbol">g</span><span class="quantity-option-label">{{ 'Grams (g)' }}</span><Check v-if="ingredient.quantityUnit === 'g'" :size="14" /></button>
                        <button type="button" class="quantity-unit-option" :class="{ selected: ingredient.quantityUnit === 'unit' }" @click="pickQuantityUnit(ingredient, 'unit')"><span class="quantity-option-symbol">{{ quantityUnitShort('unit') }}</span><span class="quantity-option-label">{{ 'Units' }}</span><Check v-if="ingredient.quantityUnit === 'unit'" :size="14" /></button>
                      </div>
                    </Teleport>
                  </span>
                </div>
              </div>
              <label class="secondary-ingredient-toggle">
                <input v-model="ingredient.secondary" type="checkbox" @change="setIngredientSecondary(ingredient)" />
                <span>Secondary ingredient · not tracked</span>
              </label>
              <div v-if="!viewing || !ingredient.secondary" class="store-picker-line">
                <template v-if="!ingredient.secondary">
                  <span class="field-caption">{{ 'Stores' }}</span>
                <div class="custom-select-wrap store-select-wrap" @click.stop>
                  <button type="button" class="custom-select-trigger" :aria-expanded="openPickerKey === `store-${ingredient.localId}`" @click="togglePicker(`store-${ingredient.localId}`, $event)">
                    <span>{{ storeSelectionLabel(ingredient.storeIds) }}</span><ChevronRight class="select-chevron" :size="15" />
                  </button>
                  <Teleport to="body">
                    <div v-if="openPickerKey === `store-${ingredient.localId}`" class="custom-select-menu store-select-menu dropdown-menu-portal" :style="dropdownStyle" @click.stop>
                      <button type="button" class="custom-select-option" :class="{ selected: !ingredient.storeIds.length }" @click="pickStore(ingredient, '')">{{ 'No store' }}<Check v-if="!ingredient.storeIds.length" :size="14" /></button>
                      <button v-for="store in stores" :key="store.id" type="button" class="custom-select-option multi-select-option" :class="{ selected: ingredient.storeIds.includes(store.id) }" @click="pickStore(ingredient, store.id)">{{ store.name }}<Check v-if="ingredient.storeIds.includes(store.id)" :size="14" /></button>
                    </div>
                  </Teleport>
                </div>
                <button
                  type="button"
                  v-if="!viewing"
                  class="text-btn add-store-link"
                  :class="{ active: addingStoreFor === ingredient.localId }"
                  :aria-expanded="addingStoreFor === ingredient.localId"
                  :aria-controls="`new-store-${ingredient.localId}`"
                  :aria-label="addingStoreFor === ingredient.localId ? 'Close' : 'Add shop'"
                  @click="addingStoreFor = addingStoreFor === ingredient.localId ? null : ingredient.localId"
                >
                  <X v-if="addingStoreFor === ingredient.localId" :size="14" />
                  <Plus v-else :size="14" />
                  <span>{{ 'Add shop' }}</span>
                </button>
                </template>
                <button v-if="!viewing" type="button" class="icon-btn remove-ingredient" :title="'Remove'" @click="removeIngredient(ingredient.localId)"><Trash2 :size="15" /></button>
              </div>
              <div v-if="!viewing && !ingredient.secondary && addingStoreFor === ingredient.localId" :id="`new-store-${ingredient.localId}`" class="new-store-form" role="region" :aria-label="'Add shop'">
                <input v-model="newStoreName" :placeholder="'New shop name'" maxlength="60" @keydown.enter.prevent="addStore(ingredient.localId)" />
                <button class="primary-btn small-btn" type="button" :disabled="!newStoreName.trim()" @click="addStore(ingredient.localId)">{{ 'Save shop' }}</button>
              </div>
              <details v-if="!ingredient.secondary" class="ingredient-nutrition-editor" :class="ingredientHasNutrition(ingredient) ? 'has-nutrition' : 'missing-nutrition'">
                <summary><span>{{ 'Nutrition' }}</span><small>{{ 'Values' }} {{ ingredient.nutritionBasis === 'unit' ? 'unit' : '100 g' }}</small></summary>
                <div class="nutrition-editor-content">
                  <div class="nutrition-basis-row">
                    <label :for="'nutrition-basis-' + ingredient.localId">{{ 'Values per' }}</label>
                    <select :id="'nutrition-basis-' + ingredient.localId" :value="ingredient.nutritionBasis || '100g'" @change="changeIngredientNutritionBasis(ingredient, $event)">
                      <option value="100g">{{ '100 g' }}</option><option value="unit">{{ 'unit' }}</option>
                    </select>
                  </div>
                  <p v-if="(ingredient.nutritionBasis === '100g' && ingredient.quantityUnit === 'unit') || (ingredient.nutritionBasis === 'unit' && ingredient.quantityUnit === 'g')" class="nutrition-unit-warning">{{ 'The quantity unit and nutrition basis do not match, so this ingredient is excluded from totals.' }}</p>
                  <div class="nutrition-input-grid">
                    <label v-for="metric in nutrientMetrics" :key="metric.key">
                      <span>{{ metric.label }} <small>({{ metric.unit }})</small></span>
                      <input type="number" min="0" step="any" :value="ingredient.nutrition?.[metric.key] ?? ''" @input="setIngredientNutrition(ingredient, metric.key, $event)" />
                    </label>
                  </div>
                  <p class="nutrition-editor-hint">{{ 'Enter values per 100 g or per unit.' }} {{ 'Changing the basis clears the entered values so they are not misinterpreted.' }}</p>
                </div>
              </details>
            </div>
          </div>
          </fieldset>
          <div v-if="!viewing" class="modal-actions"><button type="button" class="secondary-btn" @click="modal = false">{{ 'Cancel' }}</button><button class="primary-btn" type="submit">{{ 'Save' }}</button></div>
        </form>
      </section>
    </div>
  </div>
</template>

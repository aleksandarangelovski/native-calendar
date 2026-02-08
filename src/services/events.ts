import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { CalendarEvent } from '../types/event';

const COLLECTION = 'events';

export const createEvent = async (
  title: string,
  description: string,
  date: string,
) => {
  const user = auth().currentUser;
  if (!user) throw new Error('Not authenticated');

  const ref = firestore().collection(COLLECTION).doc();

  const newEvent: CalendarEvent = {
    id: ref.id,
    title,
    description,
    date,
    userId: user.uid,
  };

  await ref.set(newEvent);
  return newEvent;
};

export const updateEvent = async (
  eventId: string,
  data: Partial<CalendarEvent>,
) => {
  await firestore().collection(COLLECTION).doc(eventId).update(data);
};

export const getEventsForUser = async (): Promise<CalendarEvent[]> => {
  const user = auth().currentUser;
  if (!user) return [];

  const snap = await firestore()
    .collection(COLLECTION)
    .where('userId', '==', user.uid)
    .get();

  return snap.docs.map(d => d.data() as CalendarEvent);
};

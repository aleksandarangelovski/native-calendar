import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Input, PrimaryButton } from '../components/Form';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CalendarStackParamList } from '../navigation/CalendarStack';
import { createEvent, updateEvent } from '../services/events';
import firestore from '@react-native-firebase/firestore';
import { isValidDate } from '../utils/validation';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  body: { padding: 16 },
  label: { color: '#bbb', marginBottom: 6, marginTop: 6 },
});

type CreateOrUpdateEventScreenProps =
  | NativeStackScreenProps<CalendarStackParamList, 'CreateEvent'>
  | NativeStackScreenProps<CalendarStackParamList, 'EditEvent'>;

export const CreateOrUpdateEventScreen: React.FC<
  CreateOrUpdateEventScreenProps
> = ({ navigation, route }) => {
  const isEdit = route.name === 'EditEvent';

  const initialDate =
    route.name === 'CreateEvent' ? route.params?.date ?? '' : '';

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [date, setDate] = useState<string>(initialDate);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const canSubmit = useMemo(() => {
    return title.trim().length >= 2 && isValidDate(date);
  }, [title, date]);

  useEffect(() => {
    if (!isEdit) return;

    const eventId = route.params.eventId;

    const sub = firestore()
      .collection('events')
      .doc(eventId)
      .onSnapshot(doc => {
        const data = doc.data();
        if (!data) return;

        setTitle(data.title ?? '');
        setDescription(data.description ?? '');
        setDate(data.date ?? '');
      });

    return () => sub();
  }, [isEdit, route]);

  const onSave = async () => {
    try {
      setIsLoading(true);

      if (isEdit) {
        const eventId = route.params.eventId;
        await updateEvent(eventId, {
          title: title.trim(),
          description: description.trim(),
          date: date.trim(),
        });
      } else {
        await createEvent(title.trim(), description.trim(), date.trim());
      }

      navigation.goBack();
    } catch (e: any) {
      Alert.alert('Save failed', e?.message ?? 'Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const dateIsValid = useMemo(() => isValidDate(date), [date]);

  return (
    <View style={styles.root}>
      <AppHeader title={isEdit ? 'Edit Event' : 'Create Event'} />
      <View style={styles.body}>
        <Text style={styles.label}>Title</Text>
        <Input
          value={title}
          onChangeText={setTitle}
          placeholder="Meeting title"
        />

        <Text style={styles.label}>Description (optional)</Text>
        <Input
          value={description}
          onChangeText={setDescription}
          placeholder="Notes..."
        />

        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <Input
          value={date}
          onChangeText={setDate}
          placeholder="2026-02-07"
          autoCapitalize="none"
        />

        {date.length > 0 && !dateIsValid && (
          <Text style={{ color: '#f87171', marginTop: 3, marginLeft: 6 }}>
            Please enter a valid date (Format: YYYY-MM-DD)
          </Text>
        )}

        <PrimaryButton
          title={isLoading ? 'Saving...' : 'Save'}
          onPress={onSave}
          disabled={!canSubmit || isLoading}
          style={{ marginTop: 16 }}
        />

        <PrimaryButton
          title="Cancel"
          onPress={() => navigation.goBack()}
          style={{ marginTop: 10, backgroundColor: '#222' }}
        />
      </View>
    </View>
  );
};

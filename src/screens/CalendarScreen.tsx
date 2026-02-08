import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CalendarStackParamList } from '../navigation/CalendarStack';
import { getEventsForUser } from '../services/events';
import { CalendarEvent } from '../types/event';
import { useFocusEffect } from '@react-navigation/native';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  body: { flex: 1, padding: 16 },
  date: { color: '#888', fontSize: 14, fontWeight: '600', marginBottom: 10 },
  eventCard: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#0b0b0b',
    borderWidth: 1,
    borderColor: '#222',
    marginBottom: 10,
  },
  eventTitle: { color: '#fff', fontWeight: '600', fontSize: 16 },
  eventDesc: { color: '#aaa', marginTop: 4 },
  empty: { color: '#777', textAlign: 'center', marginTop: 40 },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  monthText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  navBtn: {
    padding: 8,
  },
  navText: {
    color: '#7dd3fc',
    fontSize: 18,
    fontWeight: '700',
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  weekDay: {
    flex: 1,
    textAlign: 'center',
    color: '#888',
    fontSize: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  dayText: {
    color: '#fff',
  },
  selectedDay: {
    backgroundColor: '#2563eb',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 99,
    marginTop: 4,
    marginBottom: 4,
    backgroundColor: '#7dd3fc',
  },
  dotHidden: {
    opacity: 0,
  },
});

type CalendarScreenProps = NativeStackScreenProps<
  CalendarStackParamList,
  'CalendarHome'
>;

const getMonthName = (date: Date) => {
  return date.toLocaleString('default', { month: 'long', year: 'numeric' });
};

const getDaysInMonth = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (date: Date) => {
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  let day = first.getDay();
  if (day === 0) day = 7;
  return day - 1;
};

export const CalendarScreen: React.FC<CalendarScreenProps> = ({
  navigation,
}) => {
  const today = new Date().toISOString().slice(0, 10);

  const [selectedDate, setSelectedDate] = useState<string | null>(today);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [currentMonth, setCurrentMonth] = useState(new Date());

  const loadEvents = async () => {
    setIsLoading(true);
    try {
      const data = await getEventsForUser();
      setEvents(data);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, []),
  );

  const eventsForDay = useMemo(() => {
    return events.filter(e => e.date === selectedDate);
  }, [events, selectedDate]);

  const eventDatesSet = useMemo(() => {
    return new Set(events.map(e => e.date));
  }, [events]);

  const goPrevMonth = () => {
    setCurrentMonth(
      prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
    setSelectedDate(null);
  };

  const goNextMonth = () => {
    setCurrentMonth(
      prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
    setSelectedDate(null);
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentMonth);

  const calendarDays = [
    ...Array(firstDayIndex).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <View style={styles.root}>
      <AppHeader
        title="Calendar"
        rightText="+ Add"
        rightDisabled={!selectedDate}
        onRightPress={() => {
          if (!selectedDate) return;
          navigation.navigate('CreateEvent', { date: selectedDate });
        }}
      />

      <View style={styles.body}>
        <View style={styles.monthHeader}>
          <Pressable onPress={goPrevMonth} style={styles.navBtn}>
            <Text style={styles.navText}>{'<'}</Text>
          </Pressable>

          <Text style={styles.monthText}>{getMonthName(currentMonth)}</Text>

          <Pressable onPress={goNextMonth} style={styles.navBtn}>
            <Text style={styles.navText}>{'>'}</Text>
          </Pressable>
        </View>

        <View style={styles.weekRow}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
            (day, index) => (
              <Text key={index} style={styles.weekDay}>
                {day}
              </Text>
            ),
          )}
        </View>

        <View style={styles.grid}>
          {calendarDays.map((day, index) => {
            if (!day) {
              return <View key={index} style={styles.dayCell} />;
            }

            const month = currentMonth.getMonth() + 1;
            const year = currentMonth.getFullYear();
            const formatted = `${year}-${String(month).padStart(
              2,
              '0',
            )}-${String(day).padStart(2, '0')}`;

            const isSelected = formatted === selectedDate;

            return (
              <Pressable
                key={index}
                style={[styles.dayCell, isSelected && styles.selectedDay]}
                onPress={() => setSelectedDate(formatted)}
              >
                <Text style={styles.dayText}>{day}</Text>
                <View
                  style={[
                    styles.dot,
                    !eventDatesSet.has(formatted) && styles.dotHidden,
                  ]}
                />
              </Pressable>
            );
          })}
        </View>

        {selectedDate && (
          <>
            <Text style={styles.date}>{selectedDate}</Text>
            <FlatList
              data={eventsForDay}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.eventCard}
                  onPress={() =>
                    navigation.navigate('EditEvent', { eventId: item.id })
                  }
                >
                  <Text style={styles.eventTitle}>{item.title}</Text>
                  {!!item.description && (
                    <Text style={styles.eventDesc}>{item.description}</Text>
                  )}
                </Pressable>
              )}
              ListEmptyComponent={
                <Text style={styles.empty}>
                  {isLoading ? 'Loading...' : 'No events for this day'}
                </Text>
              }
            />
          </>
        )}
      </View>
    </View>
  );
};

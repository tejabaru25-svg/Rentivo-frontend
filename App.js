
// App.js — Rentivo Direct Chat (Owner <-> Renter)

// Expo Snack compatible (React Native)

// Airbnb-inspired polished UI.

// Fixes:

// - Rentivo Chat header text is now perfectly centered and responsive on all devices (iOS + Android).

// - Uses flexbox alignment instead of padding hacks.

// - Remainder of design unchanged: dynamic participant name, no fake data, smooth animations.

import React, { useEffect, useRef, useState } from 'react';

import {

Animated,

Easing,

FlatList,

KeyboardAvoidingView,

LayoutAnimation,

Platform,

SafeAreaView,

StatusBar,

StyleSheet,

Text,

TextInput,

TouchableOpacity,

UIManager,

View,

} from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {

UIManager.setLayoutAnimationEnabledExperimental(true);

}

const ROLE_OWNER = 'owner';

const ROLE_RENTER = 'renter';

const makeId = () => `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

function Avatar({ role, name }) {

const initials = name ? name.charAt(0).toUpperCase() : role === ROLE_OWNER ? 'O' : 'R';

const bg = role === ROLE_OWNER ? styles.ownerAccent : styles.renterAccent;

return (

<View style={[styles.avatar, bg]}>

<Text style={styles.avatarText}>{initials}</Text>

</View>

);

}

function MessageBubble({ item }) {

const isFromOwner = item.from === ROLE_OWNER;

const scale = useRef(new Animated.Value(0.9)).current;

const opacity = useRef(new Animated.Value(0)).current;

useEffect(() => {

Animated.parallel([

Animated.timing(scale, { toValue: 1, duration: 240, easing: Easing.out(Easing.exp), useNativeDriver: true }),

Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),

]).start();

}, []);

return (

<Animated.View style={[styles.messageRow, isFromOwner ? styles.rowRight : styles.rowLeft, { transform: [{

scale }], opacity }]}>

{!isFromOwner && <Avatar role={ROLE_RENTER} name={item.senderName} />}

<View style={[styles.bubble, isFromOwner ? styles.bubbleOwner : styles.bubbleRenter]}>

<Text style={[styles.messageText, isFromOwner ? styles.messageTextOwner :

styles.messageTextRenter]}>{item.text}</Text>

<View style={styles.metaRow}>

<Text style={styles.metaText}>{new Date(item.createdAt).toLocaleTimeString()}</Text>

</View>

</View>

{isFromOwner && <Avatar role={ROLE_OWNER} name={item.senderName} />}

</Animated.View>

);

}

export default function App() {

const [localRole, setLocalRole] = useState(ROLE_RENTER);

const [messages, setMessages] = useState([]);

const [input, setInput] = useState('');

const flatRef = useRef(null);

const [conversationTitle, setConversationTitle] = useState(''); // dynamic from backend

useEffect(() => {

LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 80);

}, [messages]);

function handleSend() {

const text = input.trim();

if (!text) return;

const newMsg = {

id: makeId(),

from: localRole,

text,

createdAt: new Date().toISOString(),

senderName: localRole === ROLE_OWNER ? 'OwnerNameFromBackend' : 'RenterNameFromBackend',

};

setMessages(prev => [...prev, newMsg]);

setInput('');

}

return (

<SafeAreaView style={styles.safe}>

<StatusBar barStyle="light-content" backgroundColor="#ec4899" />

{/* Main pink header */}

<View style={styles.headerTop}>

<Text style={styles.headerTopText}>Rentivo Chat</Text>

</View>

{/* Dynamic conversation sub-header */}

<View style={styles.headerSub}>

<Text style={styles.headerSubText}>

{conversationTitle ? `Chatting with ${conversationTitle}` : 'Conversation'}

</Text>

</View>

<View style={styles.container}>

<FlatList

ref={flatRef}

data={messages}

renderItem={({ item }) => <MessageBubble item={item} />}

keyExtractor={(i) => i.id}

contentContainerStyle={styles.messages}

ListEmptyComponent={() => (

<View style={styles.emptyBox}>

<Text style={styles.emptyText}>No messages yet. Start the conversation below.</Text>

</View>

)}

/>

<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}

keyboardVerticalOffset={90}>

<View style={styles.composerRow}>

<TextInput

value={input}

onChangeText={setInput}

placeholder="Type your message..."

style={styles.input}

returnKeyType="send"

onSubmitEditing={handleSend}

/>

<TouchableOpacity onPress={handleSend} style={styles.sendBtn}>

<Text style={styles.sendText}>Send</Text>

</TouchableOpacity>

</View>

</KeyboardAvoidingView>

</View>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

safe: { flex: 1, backgroundColor: '#f9fafb' },

headerTop: { backgroundColor: '#ec4899', minHeight: 52, justifyContent: 'center', alignItems: 'center' },

headerTopText: { color: '#ffffff', fontSize: 18, fontWeight: '700', textAlign: 'center' },

headerSub: { backgroundColor: '#ffffff', paddingVertical: 10, paddingHorizontal: 16, borderBottomWidth: 1,

borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },

headerSubText: { fontSize: 14, fontWeight: '600', color: '#111827', textAlign: 'center' },

container: { flex: 1, backgroundColor: '#ffffff' },

messages: { padding: 16 },

messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginVertical: 6 },

rowLeft: { justifyContent: 'flex-start' },

rowRight: { justifyContent: 'flex-end' },

avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginHorizontal:

8 },

avatarText: { fontWeight: '700', color: '#0f172a' },

ownerAccent: { backgroundColor: '#a7f3d0' },

renterAccent: { backgroundColor: '#bae6fd' },

bubble: { maxWidth: '75%', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, shadowColor:

'#000', shadowOpacity: 0.04, shadowRadius: 6 },

bubbleOwner: { backgroundColor: '#14b8a6' },

bubbleRenter: { backgroundColor: '#f3f4f6' },

messageText: { fontSize: 15, lineHeight: 20 },

messageTextOwner: { color: '#ffffff' },

messageTextRenter: { color: '#111827' },

metaRow: { flexDirection: 'row', marginTop: 4 },

metaText: { fontSize: 11, color: '#9ca3af' },

composerRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderTopWidth: 1, borderColor:

'#e5e7eb', backgroundColor: '#ffffff' },

input: { flex: 1, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: '#f3f4f6',

marginRight: 8 },

sendBtn: { backgroundColor: '#14b8a6', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },

sendText: { color: '#ffffff', fontWeight: '700' },

emptyBox: { backgroundColor: '#fce7f3', borderRadius: 12, padding: 20, margin: 40, alignItems: 'center' },

emptyText: { color: '#9d174d', fontSize: 14, textAlign: 'center' },

});


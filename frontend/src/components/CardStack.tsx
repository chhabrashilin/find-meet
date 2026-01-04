
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    runOnJS,
    withTiming
} from 'react-native-reanimated';
import { CardRenderer } from './CardRenderer';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

interface CardStackProps {
    candidates: any[];
    schema: any;
    onSwipeLeft: (card: any) => void;
    onSwipeRight: (card: any) => void;
}

export const CardStack: React.FC<CardStackProps> = ({ candidates, schema, onSwipeLeft, onSwipeRight }) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const currentCard = candidates[currentIndex];

    const translateX = useSharedValue(0);
    const rotation = useSharedValue(0);

    const resetPosition = () => {
        'worklet';
        translateX.value = withSpring(0);
        rotation.value = withSpring(0);
    };

    const handleSwipeComplete = (direction: 'left' | 'right') => {
        const card = candidates[currentIndex];
        if (direction === 'right') onSwipeRight(card);
        else onSwipeLeft(card);

        setCurrentIndex(prev => prev + 1);
        translateX.value = 0;
        rotation.value = 0;
    };

    const gesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
            rotation.value = event.translationX / 20;
        })
        .onEnd(() => {
            if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
                const direction = translateX.value > 0 ? 'right' : 'left';
                // Animate off screen
                translateX.value = withTiming(
                    direction === 'right' ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5,
                    {},
                    () => {
                        runOnJS(handleSwipeComplete)(direction);
                    }
                );
            } else {
                resetPosition();
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { rotate: `${rotation.value}deg` }
        ],
    }));

    if (!currentCard) {
        return (
            <View style={styles.center}>
                <Text style={styles.text}>No more profiles!</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <GestureDetector gesture={gesture}>
                <Animated.View style={[styles.card, animatedStyle]}>
                    <CardRenderer attributes={currentCard.attributes} schema={schema} />
                </Animated.View>
            </GestureDetector>

            {/* Background card (next in stack) */}
            {candidates[currentIndex + 1] && (
                <View style={[styles.card, styles.backgroundCard]}>
                    <CardRenderer attributes={candidates[currentIndex + 1].attributes} schema={schema} />
                </View>
            )}
        </View>
    );
};

// Placeholder Text component to avoid import error
const Text = ({ style, children }: any) => <View><Animated.Text style={style}>{children}</Animated.Text></View>;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 18,
        color: '#333',
    },
    card: {
        width: SCREEN_WIDTH - 40,
        height: 500,
        backgroundColor: 'white',
        borderRadius: 20,
        position: 'absolute',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 10,
        padding: 20,
        justifyContent: 'center',
    },
    backgroundCard: {
        zIndex: -1,
        transform: [{ scale: 0.95 }, { translateY: 10 }],
    }
});

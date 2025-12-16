
import { screenPadding } from '@/constants/tokens'
import { defaultStyles } from '@/styles'
import { Redirect, useLocalSearchParams } from 'expo-router'
import { View } from 'react-native'

const ArtistDetailScreen = () => {
	const { name: artistName } = useLocalSearchParams<{ name: string }>()


	return (
		<View style={defaultStyles.container}>
			
		</View>
	)
}

export default ArtistDetailScreen

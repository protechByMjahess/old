import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  StatusBar, 
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useAuth } from '../../store/hooks/useAuth';
import { usePromise } from '../../hooks/usePromise';
import { Ionicons } from '@expo/vector-icons';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'BottomTabNavigator'>;

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { t, currentLanguage, isRTL } = useTranslation();
  const { login, isLoggedIn, error: authError, clearAuthError } = useAuth();
  
  // Form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<{ username?: string; password?: string }>({});
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [retryCount, setRetryCount] = useState(0);

  // Use the usePromise hook for additional loading simulation
  const { execute: executePromise, loading: promiseLoading } = usePromise(1, "Promise completed");

  // Check if user is already logged in
  useEffect(() => {
    if (isLoggedIn) {
      navigation.navigate('BottomTabNavigator');
    }
  }, [isLoggedIn, navigation]);

  // Clear auth error when component mounts
  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  // Validate form
  const validateForm = (): boolean => {
    const errors: { username?: string; password?: string } = {};

    if (!username.trim()) {
      errors.username = t('validation.usernameRequired');
    }

    if (!password.trim()) {
      errors.password = t('validation.passwordRequired');
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle login
  const handleLogin = async () => {
    try {
      // Clear previous errors
      setFormErrors({});
      clearAuthError();
      setLoadingProgress(0);

      // Validate form
      if (!validateForm()) {
        return;
      }

      // Simulate progress updates during login
      const progressInterval = setInterval(() => {
        setLoadingProgress(prev => {
          const increment = Math.random() * 20 + 5; // 5-25% increments
          return Math.min(prev + increment, 85); // Cap at 85% until complete
        });
      }, 150);

      try {
        // Execute both the login and the promise hook for enhanced loading experience
        await Promise.all([
          login(username.trim(), password.trim()),
          executePromise()
        ]);

        // Complete the progress
        setLoadingProgress(100);
        clearInterval(progressInterval);

       
       

        // Reset retry count on successful login
        setRetryCount(0);

        // Navigation will be handled by useEffect when isLoggedIn changes
      } catch (error) {
        clearInterval(progressInterval);
        setLoadingProgress(0);
        setRetryCount(prev => prev + 1);
        throw error;
      }
    } catch (error) {
      console.error('Login error:', error);
      // Error is already handled by the auth slice
    }
  };

  // Handle theme toggle
  const handleThemeToggle = () => {
    try {
      toggleTheme();
    } catch (error) {
      console.error('Theme toggle error:', error);
    }
  };

  // Check if form is loading
  const isFormLoading = promiseLoading;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <View style={styles.headerSection}>
            <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
              <Ionicons name="business" size={48} color={colors.background} />
            </View>
            
            <Text style={[styles.title, { color: colors.text }]}>
              {t('auth.loginTitle')}
            </Text>
            
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {t('auth.loginSubtitle')}
            </Text>
          </View>

          {/* Login Form */}
          <View style={[styles.formContainer, { backgroundColor: colors.surface }]}>
            {/* Username Input */}
            <View style={styles.inputContainer}>
              <View style={[styles.inputIconContainer, { backgroundColor: colors.primary }]}>
                <Ionicons name="person" size={20} color={colors.background} />
              </View>
              
              <TextInput
                style={[
                  styles.textInput,
                  { 
                    color: colors.text,
                    borderColor: formErrors.username ? colors.error : colors.border
                  }
                ]}
                placeholder={t('auth.usernamePlaceholder')}
                placeholderTextColor={colors.textSecondary}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isFormLoading}
              />
            </View>
            
            {formErrors.username && (
              <Text style={[styles.errorText, { color: colors.error }]}>
                {formErrors.username}
              </Text>
            )}

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <View style={[styles.inputIconContainer, { backgroundColor: colors.primary }]}>
                <Ionicons name="lock-closed" size={20} color={colors.background} />
              </View>
              
              <TextInput
                style={[
                  styles.textInput,
                  { 
                    color: colors.text,
                    borderColor: formErrors.password ? colors.error : colors.border
                  }
                ]}
                placeholder={t('auth.passwordPlaceholder')}
                placeholderTextColor={colors.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isFormLoading}
              />
              
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowPassword(!showPassword)}
                disabled={isFormLoading}
              >
                <Ionicons 
                  name={showPassword ? "eye-off" : "eye"} 
                  size={20} 
                  color={colors.textSecondary} 
                />
              </TouchableOpacity>
            </View>
            
            {formErrors.password && (
              <Text style={[styles.errorText, { color: colors.error }]}>
                {formErrors.password}
              </Text>
            )}

            {/* Auth Error Display */}
            {authError && (
              <View style={[styles.authErrorContainer, { backgroundColor: colors.error + '20' }]}>
                <Ionicons 
                  name={
                    authError.includes('Network') ? "wifi-outline" :
                    authError.includes('Too many') ? "time-outline" :
                    authError.includes('Server') ? "server-outline" :
                    "alert-circle"
                  } 
                  size={20} 
                  color={colors.error} 
                />
                <Text style={[styles.authErrorText, { color: colors.error }]}>
                  {authError}
                </Text>
                {retryCount > 0 && (
                  <Text style={[styles.retryCountText, { color: colors.textSecondary }]}>
                    (Attempt {retryCount + 1})
                  </Text>
                )}
              </View>
            )}

            {/* Progress Bar */}
            {isFormLoading && (
              <View style={[styles.progressContainer, { backgroundColor: colors.surface }]}>
                <View 
                  style={[
                    styles.progressBar, 
                    { 
                      backgroundColor: colors.primary,
                      width: `${loadingProgress}%`
                    }
                  ]} 
                />
              </View>
            )}

            {/* Login Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                { 
                  backgroundColor: isFormLoading ? colors.textSecondary : colors.primary,
                  opacity: isFormLoading ? 0.7 : 1
                }
              ]}
              onPress={handleLogin}
              disabled={isFormLoading}
              activeOpacity={0.8}
            >
              {isFormLoading ? (
                <ActivityIndicator color={colors.background} size="small" />
              ) : (
                <Ionicons name="log-in" size={20} color={colors.background} />
              )}
              
              <Text style={[styles.loginButtonText, { color: colors.background }]}>
                {isFormLoading ? t('auth.loginLoading') : t('auth.loginButton')}
              </Text>
            </TouchableOpacity>

            {/* Demo Credentials Hint */}
            <View style={[styles.demoHintContainer, { backgroundColor: colors.surface }]}>
              <Ionicons name="information-circle" size={16} color={colors.textSecondary} />
              <Text style={[styles.demoHintText, { color: colors.textSecondary }]}>
                Demo: olx_usr1 / olx_pass
              </Text>
            </View>
          </View>

          {/* Theme Toggle */}
          <TouchableOpacity
            style={[styles.themeButton, { backgroundColor: colors.secondary }]}
            onPress={handleThemeToggle}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isDarkMode ? "sunny" : "moon"} 
              size={20} 
              color={colors.background} 
            />
            <Text style={[styles.themeButtonText, { color: colors.background }]}>
              {t('theme.toggleTheme')}
            </Text>
          </TouchableOpacity>

          {/* Language and Theme Info */}
          <View style={[styles.infoContainer, { backgroundColor: colors.surface }]}>
            <Text style={[styles.infoText, { color: colors.text }]}>
              {t('common.language')}: {currentLanguage.toUpperCase()}
            </Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {t('common.direction')}: {isRTL ? 'RTL' : 'LTR'}
            </Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {t('theme.currentTheme')}: {t(`theme.${isDarkMode ? 'dark' : 'light'}`)}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 40,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  formContainer: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  inputIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  textInput: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: 'transparent',
  },
  passwordToggle: {
    padding: 12,
    marginLeft: 8,
  },
  errorText: {
    fontSize: 14,
    marginBottom: 16,
    marginLeft: 60,
  },
  authErrorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    gap: 12,
  },
  authErrorText: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  retryCountText: {
    fontSize: 12,
    fontStyle: 'italic',
    marginLeft: 8,
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  demoHintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    gap: 8,
  },
  demoHintText: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  themeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  themeButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoContainer: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 4,
    textAlign: 'center',
  },
});

export default LoginScreen;

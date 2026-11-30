// src/screens/TutorialScreen.js
// Tutorial Inicial (Onboarding) de 6 etapas com alta fidelidade ao Figma

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

export default function TutorialScreen({ navigation, onFinish, isReviewMode = false }) {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [currentStep, setCurrentStep] = useState(0);
  const scrollRef = useRef(null);

  const TOTAL_STEPS = 6;

  // Finaliza ou pula o tutorial
  const handleComplete = async () => {
    if (onFinish) {
      await onFinish();
    } else if (isReviewMode && navigation?.canGoBack?.()) {
      navigation.goBack();
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      scrollRef.current?.scrollTo({ x: prev * width, animated: true });
    }
  };

  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const pageIndex = Math.round(offsetX / width);
    if (pageIndex !== currentStep && pageIndex >= 0 && pageIndex < TOTAL_STEPS) {
      setCurrentStep(pageIndex);
    }
  };

  // Cores de alta fidelidade ao design do Figma
  const colors = {
    primary: '#5E43EA',
    primaryLightBg: isDark ? '#1F1A3A' : '#F0EEFC',
    cardInnerBg: isDark ? '#25293A' : '#FFFFFF',
    badgePillBg: isDark ? '#2D2755' : '#EAE6FB',
    background: isDark ? '#0F1117' : '#F8F9FD',
    textDark: isDark ? '#F9FAFB' : '#1E1B2E',
    textGray: isDark ? '#9CA3AF' : '#6B7280',
    textMuted: isDark ? '#6B7280' : '#8E8E93',
    dotInactive: isDark ? '#3D356A' : '#DCD8F7',
    dotActive: '#5E43EA',
    borderButton: isDark ? '#363C52' : '#ECECF2',
    chartGreen: '#2A9D6E',
    chartCoral: '#DF6A72',
    progressBg: isDark ? '#342E5E' : '#EBE8FA',
  };

  // ==========================================
  // Renderizadores dos Cards Superiores (Hero)
  // ==========================================

  // Etapa 1: Conheça o MeuBolso
  const renderCardStep1 = () => (
    <View style={[styles.heroCard, { backgroundColor: colors.primaryLightBg }]}>
      <Text style={[styles.cardTag, { color: colors.primary }]}>
        {t('tutorial.step1.cardTag')}
      </Text>

      <View style={[styles.centerWalletBox, { backgroundColor: colors.primary }]}>
        <Ionicons name="wallet" size={36} color="#FFFFFF" />
      </View>

      <View style={styles.featuresStack}>
        <View style={[styles.featurePill, { backgroundColor: colors.cardInnerBg }]}>
          <Ionicons name="swap-horizontal" size={19} color={colors.textGray} style={styles.pillIcon} />
          <Text style={[styles.featurePillText, { color: colors.textDark }]}>
            {t('tutorial.step1.feature1')}
          </Text>
        </View>

        <View style={[styles.featurePill, { backgroundColor: colors.cardInnerBg }]}>
          <Ionicons name="pie-chart-outline" size={19} color={colors.textGray} style={styles.pillIcon} />
          <Text style={[styles.featurePillText, { color: colors.textDark }]}>
            {t('tutorial.step1.feature2')}
          </Text>
        </View>

        <View style={[styles.featurePill, { backgroundColor: colors.cardInnerBg }]}>
          <Ionicons name="bar-chart-outline" size={19} color={colors.textGray} style={styles.pillIcon} />
          <Text style={[styles.featurePillText, { color: colors.textDark }]}>
            {t('tutorial.step1.feature3')}
          </Text>
        </View>
      </View>
    </View>
  );

  // Etapa 2: Salário
  const renderCardStep2 = () => (
    <View style={[styles.heroCard, { backgroundColor: colors.primaryLightBg }]}>
      <Text style={[styles.cardTag, { color: colors.primary }]}>
        {t('tutorial.illustrativeExample')}
      </Text>

      {/* Card Branco de Recebimento */}
      <View style={[styles.whiteCard, { backgroundColor: colors.cardInnerBg }]}>
        <View style={styles.rowAlign}>
          <Ionicons name="calendar" size={20} color={colors.primary} style={{ marginRight: 8 }} />
          <Text style={[styles.cardSubHeader, { color: colors.textDark }]}>
            {t('tutorial.step2.salaryReceipt')}
          </Text>
        </View>

        <Text style={[styles.smallLabel, { color: colors.textGray, marginTop: 10 }]}>
          {t('tutorial.step2.everyDay')}
        </Text>

        <View style={styles.salaryDayRow}>
          <Text style={[styles.salaryBigDay, { color: colors.primary }]}>
            {t('tutorial.step2.dayNumber')}
          </Text>
          <Text style={[styles.salaryDaySuffix, { color: colors.textGray }]}>
            {t('tutorial.step2.daySuffix')}
          </Text>
        </View>
      </View>

      {/* Card Roxo de Saldo Disponível */}
      <View style={[styles.purpleCard, { backgroundColor: colors.primary }]}>
        <Text style={styles.purpleCardLabel}>
          {t('tutorial.step2.availableBalance')}
        </Text>
        <Text style={styles.purpleCardValue}>
          {t('tutorial.step2.balanceValue')}
        </Text>
      </View>
    </View>
  );

  // Etapa 3: Gastos Fixos
  const renderCardStep3 = () => (
    <View style={[styles.heroCard, { backgroundColor: colors.primaryLightBg }]}>
      <Text style={[styles.cardTag, { color: colors.primary }]}>
        {t('tutorial.illustrativeExample')}
      </Text>

      <View style={[styles.whiteCard, { backgroundColor: colors.cardInnerBg }]}>
        {/* Aluguel */}
        <View style={styles.expenseRow}>
          <View style={[styles.iconBoxMini, { backgroundColor: colors.primaryLightBg }]}>
            <Ionicons name="home-outline" size={17} color={colors.primary} />
          </View>
          <View style={styles.expenseInfo}>
            <Text style={[styles.expenseTitle, { color: colors.textDark }]}>
              {t('tutorial.step3.rent')}
            </Text>
            <Text style={[styles.expenseDate, { color: colors.textMuted }]}>
              {t('tutorial.step3.rentDate')}
            </Text>
          </View>
          <Text style={[styles.expenseValue, { color: colors.textDark }]}>
            {t('tutorial.step3.rentValue')}
          </Text>
        </View>

        {/* Internet */}
        <View style={[styles.expenseRow, { marginTop: 12 }]}>
          <View style={[styles.iconBoxMini, { backgroundColor: colors.primaryLightBg }]}>
            <Ionicons name="wifi" size={17} color={colors.primary} />
          </View>
          <View style={styles.expenseInfo}>
            <Text style={[styles.expenseTitle, { color: colors.textDark }]}>
              {t('tutorial.step3.internet')}
            </Text>
            <Text style={[styles.expenseDate, { color: colors.textMuted }]}>
              {t('tutorial.step3.internetDate')}
            </Text>
          </View>
          <Text style={[styles.expenseValue, { color: colors.textDark }]}>
            {t('tutorial.step3.internetValue')}
          </Text>
        </View>

        {/* Contas mensais */}
        <View style={[styles.expenseRow, { marginTop: 12 }]}>
          <View style={[styles.iconBoxMini, { backgroundColor: colors.primaryLightBg }]}>
            <Ionicons name="receipt-outline" size={17} color={colors.primary} />
          </View>
          <View style={styles.expenseInfo}>
            <Text style={[styles.expenseTitle, { color: colors.textDark }]}>
              {t('tutorial.step3.monthlyBills')}
            </Text>
            <Text style={[styles.expenseDate, { color: colors.textMuted }]}>
              {t('tutorial.step3.monthlyBillsDate')}
            </Text>
          </View>
          <Text style={[styles.expenseValue, { color: colors.textDark }]}>
            {t('tutorial.step3.monthlyBillsValue')}
          </Text>
        </View>
      </View>

      {/* Pill Informativa */}
      <View style={[styles.informativePill, { backgroundColor: colors.badgePillBg }]}>
        <Text style={[styles.informativePillText, { color: colors.primary }]}>
          {t('tutorial.step3.includedNote')}
        </Text>
      </View>
    </View>
  );

  // Etapa 4: Movimentações
  const renderCardStep4 = () => (
    <View style={[styles.heroCard, { backgroundColor: colors.primaryLightBg }]}>
      <Text style={[styles.cardTag, { color: colors.primary }]}>
        {t('tutorial.illustrativeExample')}
      </Text>

      {/* Segmented Control Receita / Despesa */}
      <View style={styles.segmentRow}>
        <View style={styles.segmentInactive}>
          <Ionicons name="arrow-down-outline" size={15} color={colors.textGray} style={{ transform: [{ rotate: '45deg' }] }} />
          <Text style={[styles.segmentInactiveText, { color: colors.textGray }]}>
            {t('tutorial.step4.income')}
          </Text>
        </View>
        <View style={[styles.segmentActive, { backgroundColor: colors.primary }]}>
          <Ionicons name="arrow-up-outline" size={15} color="#FFFFFF" style={{ transform: [{ rotate: '45deg' }] }} />
          <Text style={styles.segmentActiveText}>
            {t('tutorial.step4.expense')}
          </Text>
        </View>
      </View>

      {/* Card Valor da despesa */}
      <View style={[styles.whiteCardCompact, { backgroundColor: colors.cardInnerBg }]}>
        <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
          {t('tutorial.step4.expenseAmount')}
        </Text>
        <Text style={[styles.bigExpenseAmount, { color: colors.primary }]}>
          {t('tutorial.step4.expenseValue')}
        </Text>
      </View>

      {/* Card Descrição */}
      <View style={[styles.whiteCardCompact, { backgroundColor: colors.cardInnerBg, marginTop: 7 }]}>
        <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
          {t('tutorial.step4.descriptionLabel')}
        </Text>
        <Text style={[styles.compactValueText, { color: colors.textDark }]}>
          {t('tutorial.step4.descriptionValue')}
        </Text>
      </View>

      {/* Categoria e Data Lado a Lado */}
      <View style={[styles.rowSpread, { marginTop: 7 }]}>
        <View style={[styles.halfCard, { backgroundColor: colors.cardInnerBg }]}>
          <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
            {t('tutorial.step4.categoryLabel')}
          </Text>
          <View style={[styles.rowAlign, { marginTop: 3 }]}>
            <Ionicons name="restaurant-outline" size={15} color={colors.primary} style={{ marginRight: 5 }} />
            <Text style={[styles.compactValueText, { color: colors.textDark }]}>
              {t('tutorial.step4.categoryValue')}
            </Text>
          </View>
        </View>

        <View style={[styles.halfCard, { backgroundColor: colors.cardInnerBg }]}>
          <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
            {t('tutorial.step4.dateLabel')}
          </Text>
          <Text style={[styles.compactValueText, { color: colors.textDark, marginTop: 3 }]}>
            {t('tutorial.step4.dateValue')}
          </Text>
        </View>
      </View>
    </View>
  );

  // Etapa 5: Orçamento
  const renderCardStep5 = () => (
    <View style={[styles.heroCard, { backgroundColor: colors.primaryLightBg }]}>
      <Text style={[styles.cardTag, { color: colors.primary }]}>
        {t('tutorial.illustrativeExample')}
      </Text>

      {/* Card Resumo do Mês */}
      <View style={[styles.whiteCardCompact, { backgroundColor: colors.cardInnerBg }]}>
        <View style={styles.rowSpread}>
          <View>
            <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
              {t('tutorial.step5.planned')}
            </Text>
            <Text style={[styles.budgetTotalValue, { color: colors.primary }]}>
              {t('tutorial.step5.plannedValue')}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
              {t('tutorial.step5.used')}
            </Text>
            <Text style={[styles.budgetTotalValue, { color: colors.textDark }]}>
              {t('tutorial.step5.usedValue')}
            </Text>
          </View>
        </View>

        {/* Barra de Progresso Geral 80% */}
        <View style={[styles.progressBarTrack, { backgroundColor: colors.progressBg, marginTop: 8 }]}>
          <View style={[styles.progressBarFill, { width: '80%', backgroundColor: colors.primary }]} />
        </View>

        <View style={[styles.rowSpread, { marginTop: 6 }]}>
          <Text style={[styles.tinySubText, { color: colors.primary, fontWeight: '600' }]}>
            {t('tutorial.step5.available')}
          </Text>
          <Text style={[styles.tinySubText, { color: colors.textMuted }]}>
            {t('tutorial.step5.budgetPercent')}
          </Text>
        </View>
      </View>

      {/* Card Limites por Categoria */}
      <View style={[styles.whiteCardCompact, { backgroundColor: colors.cardInnerBg, marginTop: 8 }]}>
        <Text style={[styles.cardSubHeader, { color: colors.textDark, marginBottom: 8 }]}>
          {t('tutorial.step5.limitsTitle')}
        </Text>

        {/* Moradia */}
        <View style={styles.categoryLimitItem}>
          <View style={styles.rowSpread}>
            <View style={styles.rowAlign}>
              <Ionicons name="home-outline" size={14} color={colors.primary} style={{ marginRight: 5 }} />
              <Text style={[styles.categoryName, { color: colors.textDark }]}>
                {t('tutorial.step5.housing')}
              </Text>
            </View>
            <Text style={[styles.categoryFraction, { color: colors.textMuted }]}>
              {t('tutorial.step5.housingLimit')}
            </Text>
          </View>
          <View style={[styles.progressBarTrackMini, { backgroundColor: colors.progressBg }]}>
            <View style={[styles.progressBarFill, { width: '90%', backgroundColor: colors.primary }]} />
          </View>
          <View style={[styles.rowSpread, { marginTop: 4 }]}>
            <Text style={[styles.tinySubText, { color: colors.primary, fontWeight: '600' }]}>
              {t('tutorial.step5.housingRemaining')}
            </Text>
            <Text style={[styles.tinySubText, { color: colors.textMuted }]}>
              {t('tutorial.step5.housingPercent')}
            </Text>
          </View>
        </View>

        {/* Alimentação */}
        <View style={[styles.categoryLimitItem, { marginTop: 8 }]}>
          <View style={styles.rowSpread}>
            <View style={styles.rowAlign}>
              <Ionicons name="restaurant-outline" size={14} color={colors.primary} style={{ marginRight: 5 }} />
              <Text style={[styles.categoryName, { color: colors.textDark }]}>
                {t('tutorial.step5.food')}
              </Text>
              <Ionicons name="information-circle-outline" size={13} color={colors.primary} style={{ marginLeft: 4 }} />
            </View>
            <Text style={[styles.categoryFraction, { color: colors.textMuted }]}>
              {t('tutorial.step5.foodLimit')}
            </Text>
          </View>
          <View style={[styles.progressBarTrackMini, { backgroundColor: colors.progressBg }]}>
            <View style={[styles.progressBarFill, { width: '95%', backgroundColor: colors.primary }]} />
          </View>
          <View style={[styles.rowSpread, { marginTop: 4 }]}>
            <Text style={[styles.tinySubText, { color: colors.primary, fontWeight: '600' }]}>
              {t('tutorial.step5.foodRemaining')}
            </Text>
            <Text style={[styles.tinySubText, { color: colors.textMuted }]}>
              {t('tutorial.step5.foodPercent')}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  // Etapa 6: Relatórios
  const renderCardStep6 = () => (
    <View style={[styles.heroCard, { backgroundColor: colors.primaryLightBg }]}>
      <Text style={[styles.cardTag, { color: colors.primary }]}>
        {t('tutorial.illustrativeExample')}
      </Text>

      {/* Gráfico de Barras Receitas e Despesas */}
      <View style={[styles.whiteCardCompact, { backgroundColor: colors.cardInnerBg }]}>
        <View style={styles.rowSpread}>
          <Text style={[styles.cardSubHeader, { color: colors.textDark }]}>
            {t('tutorial.step6.chartTitle')}
          </Text>
          <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
            {t('tutorial.step6.chartUnit')}
          </Text>
        </View>

        {/* Legenda */}
        <View style={[styles.rowAlign, { marginTop: 3 }]}>
          <View style={[styles.legendSquare, { backgroundColor: colors.chartGreen }]} />
          <Text style={[styles.legendText, { color: colors.textGray, marginRight: 12 }]}>
            {t('tutorial.step6.legendIncome')}
          </Text>
          <View style={[styles.legendSquare, { backgroundColor: colors.chartCoral }]} />
          <Text style={[styles.legendText, { color: colors.textGray }]}>
            {t('tutorial.step6.legendExpense')}
          </Text>
        </View>

        {/* Gráfico de Barras Ilustrativo */}
        <View style={styles.chartContainer}>
          {/* Grupo Ago */}
          <View style={styles.barGroup}>
            <View style={styles.barTopLabelsRow}>
              <Text style={[styles.barTopNum, { color: colors.chartGreen }]}>6.000</Text>
              <Text style={[styles.barTopNum, { color: colors.chartCoral, marginLeft: 2 }]}>4.400</Text>
            </View>
            <View style={styles.barsSideBySide}>
              <View style={[styles.singleBar, { height: 46, backgroundColor: colors.chartGreen }]} />
              <View style={[styles.singleBar, { height: 34, backgroundColor: colors.chartCoral }]} />
            </View>
            <Text style={[styles.barMonthLabel, { color: colors.textMuted }]}>
              {t('tutorial.step6.aug')}
            </Text>
          </View>

          {/* Grupo Set */}
          <View style={styles.barGroup}>
            <View style={styles.barTopLabelsRow}>
              <Text style={[styles.barTopNum, { color: colors.chartGreen }]}>6.200</Text>
              <Text style={[styles.barTopNum, { color: colors.chartCoral, marginLeft: 2 }]}>4.100</Text>
            </View>
            <View style={styles.barsSideBySide}>
              <View style={[styles.singleBar, { height: 49, backgroundColor: colors.chartGreen }]} />
              <View style={[styles.singleBar, { height: 32, backgroundColor: colors.chartCoral }]} />
            </View>
            <Text style={[styles.barMonthLabel, { color: colors.textMuted }]}>
              {t('tutorial.step6.sep')}
            </Text>
          </View>

          {/* Grupo Out */}
          <View style={styles.barGroup}>
            <View style={styles.barTopLabelsRow}>
              <Text style={[styles.barTopNum, { color: colors.chartGreen }]}>6.500</Text>
              <Text style={[styles.barTopNum, { color: colors.chartCoral, marginLeft: 2 }]}>3.850</Text>
            </View>
            <View style={styles.barsSideBySide}>
              <View style={[styles.singleBar, { height: 53, backgroundColor: colors.chartGreen }]} />
              <View style={[styles.singleBar, { height: 29, backgroundColor: colors.chartCoral }]} />
            </View>
            <Text style={[styles.barMonthLabel, { color: colors.primary, fontWeight: '700' }]}>
              {t('tutorial.step6.oct')}
            </Text>
          </View>
        </View>

        {/* Nota comparativa */}
        <View style={[styles.rowAlign, { marginTop: 6 }]}>
          <Ionicons name="arrow-down-outline" size={13} color={colors.primary} style={{ marginRight: 4, transform: [{ rotate: '45deg' }] }} />
          <Text style={[styles.trendComparisonText, { color: colors.textGray }]}>
            {t('tutorial.step6.trendNote')}
          </Text>
        </View>
      </View>

      {/* Card Economizado no Mês */}
      <View style={[styles.whiteCardCompact, { backgroundColor: colors.cardInnerBg, marginTop: 8 }]}>
        <View style={styles.rowSpread}>
          <View>
            <Text style={[styles.smallLabel, { color: colors.textMuted }]}>
              {t('tutorial.step6.savedTitle')}
            </Text>
            <Text style={[styles.savedAmountValue, { color: colors.primary }]}>
              {t('tutorial.step6.savedValue')}
            </Text>
          </View>
          <View style={[styles.savedBadgeBox, { backgroundColor: colors.badgePillBg }]}>
            <View style={styles.rowAlign}>
              <Ionicons name="trending-up-outline" size={13} color={colors.primary} style={{ marginRight: 3 }} />
              <Text style={[styles.savedBadgePct, { color: colors.primary }]}>
                {t('tutorial.step6.savedBadge')}
              </Text>
            </View>
            <Text style={[styles.savedBadgeVs, { color: colors.textMuted }]}>
              {t('tutorial.step6.vsSep')}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  // Array de passos com renderização e textos correspondentes
  const steps = [
    {
      card: renderCardStep1(),
      badge: t('tutorial.step1.badge'),
      title: t('tutorial.step1.title'),
      description: t('tutorial.step1.description'),
    },
    {
      card: renderCardStep2(),
      badge: t('tutorial.step2.badge'),
      title: t('tutorial.step2.title'),
      description: t('tutorial.step2.description'),
    },
    {
      card: renderCardStep3(),
      badge: t('tutorial.step3.badge'),
      title: t('tutorial.step3.title'),
      description: t('tutorial.step3.description'),
    },
    {
      card: renderCardStep4(),
      badge: t('tutorial.step4.badge'),
      title: t('tutorial.step4.title'),
      description: t('tutorial.step4.description'),
    },
    {
      card: renderCardStep5(),
      badge: t('tutorial.step5.badge'),
      title: t('tutorial.step5.title'),
      description: t('tutorial.step5.description'),
    },
    {
      card: renderCardStep6(),
      badge: t('tutorial.step6.badge'),
      title: t('tutorial.step6.title'),
      description: t('tutorial.step6.description'),
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Barra de Cabeçalho Superior: Logo + Nome + Pular Tutorial */}
      <View style={styles.topHeader}>
        <View style={styles.brandRow}>
          <View style={[styles.brandIconBox, { backgroundColor: colors.primary }]}>
            <Ionicons name="wallet" size={19} color="#FFFFFF" />
          </View>
          <Text style={[styles.brandTitle, { color: colors.textDark }]}>
            {t('tutorial.brand')}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleComplete}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          activeOpacity={0.7}
        >
          <Text style={[styles.skipButtonText, { color: colors.primary }]}>
            {t('tutorial.skip')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Carrossel Paginado das 6 Etapas */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={styles.carouselContainer}
      >
        {steps.map((step, index) => (
          <View key={index} style={[styles.stepPage, { width }]}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.stepPageScrollContent}
            >
              {/* Card Superior da Ilustração */}
              {step.card}

              {/* Seção de Texto Inferior */}
              <View style={styles.textSection}>
                <Text style={[styles.sectionBadge, { color: colors.primary }]}>
                  {step.badge}
                </Text>
                <Text style={[styles.sectionTitle, { color: colors.textDark }]}>
                  {step.title}
                </Text>
                <Text style={[styles.sectionDesc, { color: colors.textGray }]}>
                  {step.description}
                </Text>
              </View>
            </ScrollView>
          </View>
        ))}
      </ScrollView>

      {/* Rodapé Fixo: Indicador de Etapas + Botões */}
      <View style={[styles.footer, { paddingBottom: Math.max(14, insets.bottom + 6) }]}>
        {/* Contador: ex: 1/6 */}
        <Text style={[styles.stepCounterText, { color: colors.textMuted }]}>
          {currentStep + 1}/{TOTAL_STEPS}
        </Text>

        {/* Indicador de Bolinhas e Pílula Ativa */}
        <View style={styles.dotsRow}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.dotBase,
                i === currentStep
                  ? [styles.dotActive, { backgroundColor: colors.dotActive }]
                  : [styles.dotInactive, { backgroundColor: colors.dotInactive }],
              ]}
            />
          ))}
        </View>

        {/* Botões de Ação */}
        {currentStep === 0 ? (
          // Etapa 1: Botão único de largura total "Começar"
          <TouchableOpacity
            style={[styles.primaryButtonFull, { backgroundColor: colors.primary }]}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>
              {t('tutorial.start')}
            </Text>
          </TouchableOpacity>
        ) : (
          // Etapas 2 a 6: Botões "Voltar" e "Próximo" / "Finalizar"
          <View style={styles.buttonsRow}>
            <TouchableOpacity
              style={[
                styles.backButton,
                {
                  backgroundColor: colors.cardInnerBg,
                  borderColor: colors.borderButton,
                },
              ]}
              onPress={handleBack}
              activeOpacity={0.7}
            >
              <Text style={[styles.backButtonText, { color: colors.primary }]}>
                {t('tutorial.back')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.nextButton, { backgroundColor: colors.primary }]}
              onPress={handleNext}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>
                {currentStep === TOTAL_STEPS - 1
                  ? t('tutorial.finish')
                  : t('tutorial.next')}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 6,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandIconBox: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
    letterSpacing: -0.3,
  },
  skipButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  carouselContainer: {
    flex: 1,
  },
  stepPage: {
    flex: 1,
  },
  stepPageScrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 16,
  },
  heroCard: {
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    minHeight: 300,
    justifyContent: 'center',
  },
  cardTag: {
    fontSize: 12.5,
    fontWeight: '600',
    marginBottom: 12,
  },
  centerWalletBox: {
    width: 68,
    height: 68,
    borderRadius: 22,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#5E43EA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  featuresStack: {
    gap: 8,
  },
  featurePill: {
    height: 44,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  pillIcon: {
    marginRight: 10,
  },
  featurePillText: {
    fontSize: 13.5,
    fontWeight: '500',
  },
  whiteCard: {
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  whiteCardCompact: {
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardSubHeader: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  smallLabel: {
    fontSize: 11,
    fontWeight: '400',
  },
  salaryDayRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 2,
  },
  salaryBigDay: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 36,
  },
  salaryDaySuffix: {
    fontSize: 12.5,
    marginLeft: 8,
    paddingBottom: 4,
  },
  purpleCard: {
    borderRadius: 16,
    padding: 14,
    marginTop: 10,
  },
  purpleCardLabel: {
    color: '#E0D8FF',
    fontSize: 12,
    fontWeight: '500',
  },
  purpleCardValue: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4,
  },
  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBoxMini: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  expenseDate: {
    fontSize: 11,
    marginTop: 1,
  },
  expenseValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  informativePill: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  informativePillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  segmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  segmentInactive: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  segmentInactiveText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 5,
  },
  segmentActive: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 7,
    borderRadius: 10,
    marginLeft: 10,
  },
  segmentActiveText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 5,
  },
  bigExpenseAmount: {
    fontSize: 25,
    fontWeight: '700',
    marginTop: 2,
  },
  compactValueText: {
    fontSize: 13,
    fontWeight: '500',
  },
  halfCard: {
    flex: 1,
    borderRadius: 14,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  budgetTotalValue: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  progressBarTrack: {
    height: 5,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarTrackMini: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 5,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  tinySubText: {
    fontSize: 10.5,
  },
  categoryLimitItem: {
    marginVertical: 1,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
  },
  categoryFraction: {
    fontSize: 11,
  },
  legendSquare: {
    width: 7,
    height: 7,
    borderRadius: 2,
    marginRight: 4,
  },
  legendText: {
    fontSize: 10.5,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 86,
    marginTop: 4,
    paddingBottom: 2,
  },
  barGroup: {
    alignItems: 'center',
  },
  barTopLabelsRow: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  barTopNum: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  barsSideBySide: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  singleBar: {
    width: 13,
    borderRadius: 3,
    marginHorizontal: 1.5,
  },
  barMonthLabel: {
    fontSize: 10.5,
    marginTop: 3,
  },
  trendComparisonText: {
    fontSize: 10.5,
  },
  savedAmountValue: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  savedBadgeBox: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  savedBadgePct: {
    fontSize: 11,
    fontWeight: '700',
  },
  savedBadgeVs: {
    fontSize: 9.5,
    marginTop: 1,
  },
  textSection: {
    marginTop: 14,
    paddingHorizontal: 4,
  },
  sectionBadge: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: '700',
    lineHeight: 29,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  sectionDesc: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  stepCounterText: {
    fontSize: 11.5,
    fontWeight: '600',
    alignSelf: 'center',
    marginBottom: 6,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  dotBase: {
    marginHorizontal: 2.5,
  },
  dotActive: {
    width: 20,
    height: 5.5,
    borderRadius: 3,
  },
  dotInactive: {
    width: 5.5,
    height: 5.5,
    borderRadius: 3,
  },
  primaryButtonFull: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  nextButton: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '600',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowSpread: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
